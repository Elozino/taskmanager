import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskCard from "@/components/cards/TaskCard";
import type { Task } from "@/service/hooks/task.service";

const mockTask: Task = {
  _id: "task-1",
  title: "Test Task",
  description: "This is a test task description",
  status: "Pending",
  priority: "High",
  dueDate: "2025-06-01T00:00:00.000Z",
  createdAt: "2025-05-01T00:00:00.000Z",
  updatedAt: "2025-05-01T00:00:00.000Z",
  assignedTo: [
    { _id: "user-1", email: "test@test.com", profileImageUrl: "" },
  ],
  attachments: null,
  attachment: null,
  progress: 50,
  __v: 0,
  completedChecklistCount: 1,
  todoChecklist: [
    { text: "Item 1", completed: true, _id: "tc-1" },
    { text: "Item 2", completed: false, _id: "tc-2" },
  ],
};

describe("TaskCard", () => {
  it("renders task title and description", () => {
    render(<TaskCard task={mockTask} onTaskClick={vi.fn()} />);
    expect(screen.getByText("Test Task")).toBeInTheDocument();
    expect(
      screen.getByText("This is a test task description")
    ).toBeInTheDocument();
  });

  it("renders status and priority labels", () => {
    render(<TaskCard task={mockTask} onTaskClick={vi.fn()} />);
    expect(screen.getByText("Pending")).toBeInTheDocument();
    expect(screen.getByText("High Priority")).toBeInTheDocument();
  });

  it("renders checklist progress", () => {
    render(<TaskCard task={mockTask} onTaskClick={vi.fn()} />);
    expect(screen.getByText("1 / 2")).toBeInTheDocument();
  });

  it("calls onTaskClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<TaskCard task={mockTask} onTaskClick={handleClick} />);
    await user.click(screen.getByText("Test Task"));
    expect(handleClick).toHaveBeenCalledWith(mockTask);
  });

  it("renders attachment count when attachments exist", () => {
    const taskWithAttachments = {
      ...mockTask,
      attachments: ["file1.pdf", "file2.pdf"],
    };
    render(<TaskCard task={taskWithAttachments} onTaskClick={vi.fn()} />);
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("does not render attachment count when no attachments", () => {
    render(<TaskCard task={mockTask} onTaskClick={vi.fn()} />);
    expect(screen.queryByText("2")).not.toBeInTheDocument();
  });
});
