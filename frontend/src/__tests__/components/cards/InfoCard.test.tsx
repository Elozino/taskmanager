import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import InfoCard from "@/components/cards/InfoCard";

describe("InfoCard", () => {
  it("renders label and value", () => {
    render(<InfoCard label="tasks" value={10} color="bg-blue-500" />);
    expect(screen.getByText("10")).toBeInTheDocument();
    expect(screen.getByText("tasks")).toBeInTheDocument();
  });

  it("renders string value", () => {
    render(<InfoCard label="users" value="All" color="bg-green-500" />);
    expect(screen.getByText("All")).toBeInTheDocument();
    expect(screen.getByText("users")).toBeInTheDocument();
  });

  it("renders the color indicator dot", () => {
    const { container } = render(
      <InfoCard label="pending" value={5} color="bg-cyan-500" />
    );
    const dot = container.querySelector(".bg-cyan-500");
    expect(dot).toBeInTheDocument();
  });

  it("renders with zero value", () => {
    render(<InfoCard label="overdue" value={0} color="bg-red-500" />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });
});
