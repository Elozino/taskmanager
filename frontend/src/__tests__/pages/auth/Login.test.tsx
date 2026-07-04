import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import Login from "@/pages/auth/Login";

const mockMutateAsync = vi.fn();

vi.mock("@/service/hooks/auth.service", () => ({
  useLogin: () => ({
    mutateAsync: mockMutateAsync,
    isPending: false,
  }),
}));

vi.mock("@/components/layouts/AuthLayout", () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

const renderWithRouter = (ui: React.ReactElement) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

describe("Login", () => {
  it("renders the welcome heading", () => {
    renderWithRouter(<Login />);
    expect(screen.getByText("Welcome back")).toBeInTheDocument();
  });

  it("renders email and password inputs", () => {
    renderWithRouter(<Login />);
    expect(screen.getByPlaceholderText("email@email.com")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("************ min 8 characters")
    ).toBeInTheDocument();
  });

  it("renders the login button", () => {
    renderWithRouter(<Login />);
    expect(screen.getByRole("button", { name: /launch dashboard/i })).toBeInTheDocument();
  });

  it("renders sign up link", () => {
    renderWithRouter(<Login />);
    expect(screen.getByText("Create one")).toHaveAttribute("href", "/signup");
  });

  it("shows validation error when form is submitted empty", async () => {
    const user = userEvent.setup();
    renderWithRouter(<Login />);
    await user.click(screen.getByRole("button", { name: /launch dashboard/i }));
    // Form shows password error first due to display logic
    expect(
      await screen.findByText("Password is required")
    ).toBeInTheDocument();
  });

  it("does not submit with short password", async () => {
    const user = userEvent.setup();
    renderWithRouter(<Login />);
    await user.type(
      screen.getByPlaceholderText("email@email.com"),
      "test@test.com"
    );
    await user.type(
      screen.getByPlaceholderText("************ min 8 characters"),
      "123"
    );
    await user.click(screen.getByRole("button", { name: /launch dashboard/i }));
    expect(
      await screen.findByText("Password must be at least 8 characters")
    ).toBeInTheDocument();
    expect(mockMutateAsync).not.toHaveBeenCalled();
  });

  it("does not call mutateAsync when form is invalid", async () => {
    const user = userEvent.setup();
    renderWithRouter(<Login />);
    await user.click(screen.getByRole("button", { name: /launch dashboard/i }));
    await screen.findByText("Password is required");
    expect(mockMutateAsync).not.toHaveBeenCalled();
  });

  it("calls mutateAsync with form data when valid", async () => {
    const user = userEvent.setup();
    mockMutateAsync.mockResolvedValueOnce({});
    renderWithRouter(<Login />);
    await user.type(
      screen.getByPlaceholderText("email@email.com"),
      "test@test.com"
    );
    await user.type(
      screen.getByPlaceholderText("************ min 8 characters"),
      "password123"
    );
    await user.click(screen.getByRole("button", { name: /launch dashboard/i }));
    expect(mockMutateAsync).toHaveBeenCalledWith({
      email: "test@test.com",
      password: "password123",
    });
  });
});
