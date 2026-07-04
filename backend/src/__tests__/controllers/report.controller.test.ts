import { describe, it, expect } from "vitest";
import express from "express";
import request from "supertest";
import ExcelJS from "exceljs";

import taskModel from "@/models/task.model";
import userModel from "@/models/user.model";
import { exportTaskReport, exportUserReport } from "@/controllers/report.controller";

const createApp = () => {
  const app = express();
  app.use(express.json());

  app.get("/api/reports/tasks", exportTaskReport);
  app.get("/api/reports/users", exportUserReport);

  return app;
};

const createTestUser = (overrides = {}) =>
  userModel.create({
    name: "Test User",
    email: `test-${Date.now()}-${Math.random()}@example.com`,
    password: "hashedpassword",
    role: "member",
    ...overrides,
  });

const binaryParser = (res: request.Response, callback: (err: Error | null, body: Buffer) => void) => {
  const chunks: Buffer[] = [];
  res.on("data", (chunk: Buffer) => {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  });
  res.on("end", () => {
    callback(null, Buffer.concat(chunks));
  });
};

const getBinary = (app: express.Express, path: string) =>
  request(app).get(path).buffer(true).parse(binaryParser);

const loadWorksheet = async (buffer: Buffer, sheetName: string) => {
  const workbook = new ExcelJS.Workbook();
  // exceljs's bundled Buffer type predates the generic Buffer<ArrayBufferLike>
  // this project's @types/node declares, so the two Buffer types are
  // structurally incompatible even though they're the same at runtime.
  await workbook.xlsx.load(buffer as unknown as Parameters<typeof workbook.xlsx.load>[0]);
  return workbook.getWorksheet(sheetName)!;
};

// Headers aren't preserved as JS keys once round-tripped through xlsx, so
// rebuild row objects from the header row text instead of relying on
// worksheet.columns[].key.
const rowsAsObjects = (worksheet: ExcelJS.Worksheet) => {
  const headers = (worksheet.getRow(1).values as unknown[]).map((h) => String(h ?? ""));
  const rows: Record<string, unknown>[] = [];
  for (let i = 2; i <= worksheet.rowCount; i++) {
    const values = worksheet.getRow(i).values as unknown[];
    const obj: Record<string, unknown> = {};
    headers.forEach((header, idx) => {
      if (idx === 0) return;
      obj[header] = values[idx];
    });
    rows.push(obj);
  }
  return rows;
};

describe("Report Controller", () => {
  const app = createApp();

  describe("GET /api/reports/tasks", () => {
    it("returns an xlsx file with the expected headers", async () => {
      const res = await request(app).get("/api/reports/tasks");

      expect(res.status).toBe(200);
      expect(res.headers["content-type"]).toBe(
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
      expect(res.headers["content-disposition"]).toBe(
        "attachment; filename=tasks_report.xlsx"
      );
    });

    it("includes a row per task with assignee info", async () => {
      const user = await createTestUser({ email: "report-assignee@example.com", name: "Assignee One" });

      await taskModel.create({
        title: "Report Task",
        description: "A task for the report",
        priority: "High",
        status: "Pending",
        assignedTo: [user._id],
        createdBy: user._id,
      });

      const res = await getBinary(app, "/api/reports/tasks");
      const worksheet = await loadWorksheet(res.body, "Tasks Report");
      const rows = rowsAsObjects(worksheet);
      const reportRow = rows.find((row) => row["Title"] === "Report Task");

      expect(reportRow).toBeDefined();
      expect(reportRow?.["Assigned To"]).toBe("Assignee One report-assignee@example.com");
      expect(reportRow?.["Priority"]).toBe("High");
      expect(reportRow?.["Status"]).toBe("Pending");
    });

    it("marks tasks without assignees as Unassigned", async () => {
      await taskModel.create({
        title: "Orphan Task",
        description: "No one assigned",
      });

      const res = await getBinary(app, "/api/reports/tasks");
      const worksheet = await loadWorksheet(res.body, "Tasks Report");
      const rows = rowsAsObjects(worksheet);
      const orphanRow = rows.find((row) => row["Title"] === "Orphan Task");

      expect(orphanRow?.["Assigned To"]).toBe("Unassigned");
    });

    it("returns a valid empty workbook when there are no tasks", async () => {
      const res = await getBinary(app, "/api/reports/tasks");
      const worksheet = await loadWorksheet(res.body, "Tasks Report");

      expect(worksheet).toBeDefined();
      expect(worksheet.rowCount).toBe(1);
    });
  });

  describe("GET /api/reports/users", () => {
    it("returns an xlsx file with the expected headers", async () => {
      const res = await request(app).get("/api/reports/users");

      expect(res.status).toBe(200);
      expect(res.headers["content-type"]).toBe(
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
      expect(res.headers["content-disposition"]).toBe(
        "attachment; filename=users_report.xlsx"
      );
    });

    it("aggregates task counts per user by status", async () => {
      const user = await createTestUser({ email: "report-agg@example.com", name: "Agg User" });

      await taskModel.create([
        { title: "T1", description: "d", status: "Pending", assignedTo: [user._id] },
        { title: "T2", description: "d", status: "Completed", assignedTo: [user._id] },
        { title: "T3", description: "d", status: "In Progress", assignedTo: [user._id] },
      ]);

      const res = await getBinary(app, "/api/reports/users");
      const worksheet = await loadWorksheet(res.body, "Users Report");
      const rows = rowsAsObjects(worksheet);
      const userRow = rows.find((row) => row["Email"] === "report-agg@example.com");

      expect(userRow?.["Task Assigned Tasks"]).toBe(3);
      expect(userRow?.["Pending Tasks"]).toBe(1);
      expect(userRow?.["Completed Tasks"]).toBe(1);
      expect(userRow?.["In Progress Tasks"]).toBe(1);
    });

    it("returns a valid empty workbook when there are no users", async () => {
      const res = await getBinary(app, "/api/reports/users");
      const worksheet = await loadWorksheet(res.body, "Users Report");

      expect(worksheet).toBeDefined();
      expect(worksheet.rowCount).toBe(1);
    });
  });
});
