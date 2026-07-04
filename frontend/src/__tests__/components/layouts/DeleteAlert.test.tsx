import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DeleteAlert from "@/components/layouts/DeleteAlert";

describe("DeleteAlert", () => {
  it("renders the provided content", () => {
    render(<DeleteAlert content="Are you sure you want to delete this task?" onDelete={vi.fn()} />);
    expect(
      screen.getByText("Are you sure you want to delete this task?")
    ).toBeInTheDocument();
  });

  it("calls onDelete when the DELETE button is clicked", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    render(<DeleteAlert content="Confirm delete" onDelete={onDelete} />);

    await user.click(screen.getByText("DELETE"));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
