import { describe, it, expect } from "vitest";
import taskModel from "@/models/task.model";

describe("Task Model", () => {
  it("requires title and description", async () => {
    await expect(taskModel.create({})).rejects.toThrow();
    await expect(taskModel.create({ title: "Only title" })).rejects.toThrow();
    await expect(
      taskModel.create({ description: "Only description" })
    ).rejects.toThrow();
  });

  it("applies default values", async () => {
    const task = await taskModel.create({
      title: "Defaults Task",
      description: "Testing defaults",
    });

    expect(task.priority).toBe("Medium");
    expect(task.status).toBe("Pending");
    expect(task.progress).toBe(0);
    expect(task.dueDate).toBeNull();
    expect(task.createdAt).toBeInstanceOf(Date);
    expect(task.updatedAt).toBeInstanceOf(Date);
  });

  it("defaults todoChecklist items to not completed", async () => {
    const task = await taskModel.create({
      title: "Checklist Task",
      description: "Testing checklist defaults",
      todoChecklist: [{ text: "Do the thing" }],
    });

    expect(task.todoChecklist[0].completed).toBe(false);
  });

  it("rejects an invalid priority", async () => {
    await expect(
      taskModel.create({
        title: "Bad Priority",
        description: "Testing priority enum",
        priority: "Urgent",
      })
    ).rejects.toThrow();
  });

  it("rejects an invalid status", async () => {
    await expect(
      taskModel.create({
        title: "Bad Status",
        description: "Testing status enum",
        status: "Archived",
      })
    ).rejects.toThrow();
  });

  it("accepts valid priority and status values", async () => {
    const task = await taskModel.create({
      title: "Valid Task",
      description: "Testing valid enum values",
      priority: "Low",
      status: "In Progress",
    });

    expect(task.priority).toBe("Low");
    expect(task.status).toBe("In Progress");
  });
});
