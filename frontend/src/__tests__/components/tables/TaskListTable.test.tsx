import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import TaskListTable from "@/components/tables/TaskListTable";
import { TASK_PRIORITY, TASK_STATUS } from "@/types/enum";
import type { GetDashboardDataResponseDTO } from "@/service/hooks/task.service";

type RecentTask = GetDashboardDataResponseDTO["recentTasks"][number];

const buildTask = (overrides: Partial<RecentTask> = {}): RecentTask => ({
  _id: "task-1",
  title: "Ship the report",
  priority: TASK_PRIORITY.HIGH,
  status: TASK_STATUS.PENDING,
  dueDate: "2025-06-01T00:00:00.000Z",
  createdAt: "2025-05-01T00:00:00.000Z",
  ...overrides,
});

describe("TaskListTable", () => {
  it("renders a row per task with title, status, and priority", () => {
    render(
      <TaskListTable
        tableData={[
          buildTask({ _id: "1", title: "Task One" }),
          buildTask({ _id: "2", title: "Task Two", status: TASK_STATUS.COMPLETED }),
        ]}
      />
    );

    expect(screen.getByText("Task One")).toBeInTheDocument();
    expect(screen.getByText("Task Two")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
    expect(screen.getByText("Completed")).toBeInTheDocument();
    expect(screen.getAllByText("High")).toHaveLength(2);
  });

  it("formats the created date", () => {
    render(
      <TaskListTable
        tableData={[buildTask({ createdAt: "2025-05-01T00:00:00.000Z" })]}
      />
    );

    expect(screen.getByText("1st, May 2025")).toBeInTheDocument();
  });

  it("shows N/A when createdAt is missing", () => {
    render(<TaskListTable tableData={[buildTask({ createdAt: "" })]} />);
    expect(screen.getByText("N/A")).toBeInTheDocument();
  });
});
