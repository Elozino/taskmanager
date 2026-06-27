import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import Progress from "@/components/layouts/Progress";

describe("Progress", () => {
  it("renders a progress bar", () => {
    const { container } = render(<Progress progress={50} status="Pending" />);
    const bar = container.querySelector(".h-1\\.5");
    expect(bar).toBeInTheDocument();
  });

  it("renders with 0% progress", () => {
    const { container } = render(<Progress progress={0} status="Pending" />);
    expect(container.querySelector(".h-1\\.5")).toBeInTheDocument();
  });

  it("renders with 100% progress", () => {
    const { container } = render(
      <Progress progress={100} status="Completed" />
    );
    expect(container.querySelector(".h-1\\.5")).toBeInTheDocument();
  });

  it("applies correct color for In Progress status", () => {
    const { container } = render(
      <Progress progress={50} status="In Progress" />
    );
    const bar = container.querySelector(".bg-cyan-500");
    expect(bar).toBeInTheDocument();
  });

  it("applies correct color for Completed status", () => {
    const { container } = render(
      <Progress progress={100} status="Completed" />
    );
    const bar = container.querySelector(".bg-indigo-500");
    expect(bar).toBeInTheDocument();
  });

  it("applies default color for Pending status", () => {
    const { container } = render(<Progress progress={0} status="Pending" />);
    const bar = container.querySelector(".bg-violet-500");
    expect(bar).toBeInTheDocument();
  });
});
