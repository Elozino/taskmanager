import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskStatusTabs from "@/components/tabs/TaskStatusTabs";

const tabs = [
  { label: "All", count: 5 },
  { label: "Pending", count: 2 },
  { label: "Completed", count: 3 },
];

describe("TaskStatusTabs", () => {
  it("renders each tab's label and count", () => {
    render(<TaskStatusTabs tabs={tabs} activeTab="All" setActiveTab={vi.fn()} />);

    expect(screen.getByText("All")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("Completed")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("applies active styling to the active tab", () => {
    render(<TaskStatusTabs tabs={tabs} activeTab="Pending" setActiveTab={vi.fn()} />);

    const pendingButton = screen.getByText("Pending").closest("button")!;
    const allButton = screen.getByText("All").closest("button")!;

    expect(pendingButton.className).toContain("bg-ink");
    expect(allButton.className).not.toContain("bg-ink");
  });

  it("calls setActiveTab with the clicked tab's label", async () => {
    const user = userEvent.setup();
    const setActiveTab = vi.fn();
    render(<TaskStatusTabs tabs={tabs} activeTab="All" setActiveTab={setActiveTab} />);

    await user.click(screen.getByText("Completed"));
    expect(setActiveTab).toHaveBeenCalledWith("Completed");
  });
});
