import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Progress from "@/components/layouts/Progress";

describe("Progress", () => {
  it("renders a progress bar", () => {
    render(<Progress progress={50} status="Pending" />);
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("renders with 0% progress", () => {
    render(<Progress progress={0} status="Pending" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });

  it("renders with 100% progress", () => {
    render(<Progress progress={100} status="Completed" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });

  it("applies correct color for In Progress status", () => {
    const { container } = render(
      <Progress progress={50} status="In Progress" />
    );
    const bar = container.querySelector("[style*='rgb(20, 184, 166)']");
    expect(bar).toBeInTheDocument();
  });

  it("applies correct color for Completed status", () => {
    const { container } = render(
      <Progress progress={100} status="Completed" />
    );
    const bar = container.querySelector("[style*='rgb(34, 197, 94)']");
    expect(bar).toBeInTheDocument();
  });

  it("applies default color for Pending status", () => {
    const { container } = render(<Progress progress={0} status="Pending" />);
    const bar = container.querySelector("[style*='rgb(108, 92, 231)']");
    expect(bar).toBeInTheDocument();
  });
});
