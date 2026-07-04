import { describe, it, expect, beforeEach } from "vitest";
import express, { Request, Response, NextFunction } from "express";
import request from "supertest";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";

process.env.JWT_SECRET = "test-secret";

import taskModel from "@/models/task.model";
import userModel from "@/models/user.model";
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  updateTaskChecklist,
} from "@/controllers/task.controller";

const createApp = () => {
  const app = express();
  app.use(express.json());

  const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json({ message: "Not authorized" });
      return;
    }
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
      const user = await userModel.findById(decoded.id).select("-password");
      if (!user) {
        res.status(404).json({ message: "User not found" });
        return;
      }
      req.user = user;
      next();
    } catch {
      res.status(401).json({ message: "Invalid token" });
    }
  };

  app.post("/api/tasks", authMiddleware, createTask);
  app.get("/api/tasks", authMiddleware, getTasks);
  app.get("/api/tasks/:id", authMiddleware, getTaskById);
  app.put("/api/tasks/:id", authMiddleware, updateTask);
  app.delete("/api/tasks/:id", authMiddleware, deleteTask);
  app.put("/api/tasks/:id/todo", authMiddleware, updateTaskChecklist);

  return app;
};

const createTestUser = async (overrides = {}) => {
  const user = await userModel.create({
    name: "Test User",
    email: `test-${Date.now()}@example.com`,
    password: "hashedpassword",
    role: "member",
    ...overrides,
  });
  return user;
};

const generateToken = (userId: string) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET!, { expiresIn: "1d" });
};

describe("Task Controller", () => {
  const app = createApp();

  describe("POST /api/tasks", () => {
    it("creates a task successfully", async () => {
      const user = await createTestUser({ role: "admin" });
      const token = generateToken(user._id.toString());

      const res = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({
          title: "Test Task",
          description: "Test description",
          priority: "High",
          assignedTo: [user._id.toString()],
        });

      expect(res.status).toBe(201);
      expect(res.body.message).toBe("Task created successfully");
      expect(res.body.task.title).toBe("Test Task");
    });
  });

  describe("GET /api/tasks", () => {
    it("returns tasks for admin user", async () => {
      const user = await createTestUser({ role: "admin", email: "admin-tasks@example.com" });
      const token = generateToken(user._id.toString());

      await taskModel.create({
        title: "Admin Task",
        description: "Admin task description",
        assignedTo: [user._id],
        createdBy: user._id,
      });

      const res = await request(app)
        .get("/api/tasks")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.tasks).toBeDefined();
      expect(res.body.statusSummary).toBeDefined();
    });

    it("returns 401 without token", async () => {
      const res = await request(app).get("/api/tasks");
      expect(res.status).toBe(401);
    });
  });

  describe("GET /api/tasks/:id", () => {
    it("returns a task by id", async () => {
      const user = await createTestUser({ role: "admin", email: "admin-byid@example.com" });
      const token = generateToken(user._id.toString());

      const task = await taskModel.create({
        title: "Find Me",
        description: "Find this task",
        assignedTo: [user._id],
        createdBy: user._id,
      });

      const res = await request(app)
        .get(`/api/tasks/${task._id}`)
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.title).toBe("Find Me");
    });

    it("returns 404 for nonexistent task", async () => {
      const user = await createTestUser({ role: "admin", email: "admin-notfound@example.com" });
      const token = generateToken(user._id.toString());
      const fakeId = new mongoose.Types.ObjectId();

      const res = await request(app)
        .get(`/api/tasks/${fakeId}`)
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(404);
    });
  });

  describe("PUT /api/tasks/:id", () => {
    it("updates a task", async () => {
      const user = await createTestUser({ role: "admin", email: "admin-update@example.com" });
      const token = generateToken(user._id.toString());

      const task = await taskModel.create({
        title: "Old Title",
        description: "Old description",
        assignedTo: [user._id],
        createdBy: user._id,
      });

      const res = await request(app)
        .put(`/api/tasks/${task._id}`)
        .set("Authorization", `Bearer ${token}`)
        .send({ title: "New Title" });

      expect(res.status).toBe(200);
      expect(res.body.message).toBe("Task updated successfully");
    });
  });

  describe("DELETE /api/tasks/:id", () => {
    it("deletes a task", async () => {
      const user = await createTestUser({ role: "admin", email: "admin-delete@example.com" });
      const token = generateToken(user._id.toString());

      const task = await taskModel.create({
        title: "Delete Me",
        description: "To be deleted",
        assignedTo: [user._id],
        createdBy: user._id,
      });

      const res = await request(app)
        .delete(`/api/tasks/${task._id}`)
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.message).toBe("Task deleted successfully");

      const deleted = await taskModel.findById(task._id);
      expect(deleted).toBeNull();
    });

    it("returns 404 for nonexistent task", async () => {
      const user = await createTestUser({ role: "admin", email: "admin-delnotfound@example.com" });
      const token = generateToken(user._id.toString());
      const fakeId = new mongoose.Types.ObjectId();

      const res = await request(app)
        .delete(`/api/tasks/${fakeId}`)
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(404);
    });
  });

  describe("PUT /api/tasks/:id/todo", () => {
    it("updates checklist and computes progress", async () => {
      const user = await createTestUser({ role: "admin", email: "admin-todo@example.com" });
      const token = generateToken(user._id.toString());

      const task = await taskModel.create({
        title: "Todo Task",
        description: "With checklist",
        assignedTo: [user._id],
        createdBy: user._id,
        todoChecklist: [
          { text: "Item 1", completed: false },
          { text: "Item 2", completed: false },
        ],
      });

      const res = await request(app)
        .put(`/api/tasks/${task._id}/todo`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          todoChecklist: [
            { text: "Item 1", completed: true },
            { text: "Item 2", completed: true },
          ],
        });

      expect(res.status).toBe(200);
      expect(res.body.message).toBe("Task updated successfully");
      expect(res.body.updatedTask.progress).toBe(100);
      expect(res.body.updatedTask.status).toBe("Completed");
    });

    it("sets status to In Progress when partially complete", async () => {
      const user = await createTestUser({ role: "admin", email: "admin-todoprogress@example.com" });
      const token = generateToken(user._id.toString());

      const task = await taskModel.create({
        title: "Partial Task",
        description: "Partial checklist",
        assignedTo: [user._id],
        createdBy: user._id,
        todoChecklist: [
          { text: "Item 1", completed: false },
          { text: "Item 2", completed: false },
        ],
      });

      const res = await request(app)
        .put(`/api/tasks/${task._id}/todo`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          todoChecklist: [
            { text: "Item 1", completed: true },
            { text: "Item 2", completed: false },
          ],
        });

      expect(res.status).toBe(200);
      expect(res.body.updatedTask.status).toBe("In Progress");
      expect(res.body.updatedTask.progress).toBe(50);
    });
  });
});
