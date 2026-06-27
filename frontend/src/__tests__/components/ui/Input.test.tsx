import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Input from "@/components/ui/Input";

describe("Input", () => {
  it("renders with label", () => {
    render(<Input label="Email" />);
    expect(screen.getByText("Email")).toBeInTheDocument();
  });

  it("renders input element", () => {
    render(<Input label="Email" />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("displays placeholder text", () => {
    render(<Input label="Email" placeholder="Enter email" />);
    expect(screen.getByPlaceholderText("Enter email")).toBeInTheDocument();
  });

  it("handles value changes", async () => {
    const user = userEvent.setup();
    render(<Input label="Email" />);
    const input = screen.getByRole("textbox");
    await user.type(input, "test@example.com");
    expect(input).toHaveValue("test@example.com");
  });

  it("renders password type input", () => {
    render(<Input label="Password" type="password" />);
    const input = screen.getByDisplayValue("");
    expect(input).toHaveAttribute("type", "password");
  });

  it("shows password toggle icon for password inputs", () => {
    const { container } = render(<Input label="Password" type="password" />);
    const toggle = container.querySelector("svg.cursor-pointer");
    expect(toggle).toBeInTheDocument();
  });

  it("toggles password visibility on click", async () => {
    const user = userEvent.setup();
    const { container } = render(<Input label="Password" type="password" />);
    const input = screen.getByDisplayValue("");

    expect(input).toHaveAttribute("type", "password");

    // Click to show password
    const toggle1 = container.querySelector("svg.cursor-pointer")!;
    await user.click(toggle1);
    expect(input).toHaveAttribute("type", "text");

    // Re-query after re-render, click to hide password
    const toggle2 = container.querySelector("svg.cursor-pointer")!;
    await user.click(toggle2);
    expect(input).toHaveAttribute("type", "password");
  });

  it("does not show toggle for non-password inputs", () => {
    const { container } = render(<Input label="Email" />);
    expect(container.querySelector("svg.cursor-pointer")).not.toBeInTheDocument();
  });

  it("forwards additional props to input", () => {
    render(<Input label="Email" disabled />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });
});
