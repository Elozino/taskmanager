import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import SignUp from "@/pages/auth/SignUp";

vi.mock("@/service/hooks/auth.service", () => ({
  useRegister: () => ({
    mutateAsync: vi.fn(),
    isPending: false,
  }),
  useUploadImage: () => ({
    mutateAsync: vi.fn(),
    isPending: false,
  }),
}));

vi.mock("@/components/layouts/AuthLayout", () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@/components/ui/ImageSelector", () => ({
  default: () => <div data-testid="image-selector" />,
}));

const renderWithRouter = (ui: React.ReactElement) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

describe("SignUp", () => {
  it("renders the create account heading", () => {
    renderWithRouter(<SignUp />);
    expect(screen.getByText("Create your command profile")).toBeInTheDocument();
  });

  it("renders all form fields", () => {
    renderWithRouter(<SignUp />);
    expect(screen.getByPlaceholderText("John Doe")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("email@email.com")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("************ min 8 characters")
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText("6 Digit Code")).toBeInTheDocument();
  });

  it("renders the sign up button", () => {
    renderWithRouter(<SignUp />);
    expect(
      screen.getByRole("button", { name: /sign up/i })
    ).toBeInTheDocument();
  });

  it("renders login link", () => {
    renderWithRouter(<SignUp />);
    expect(screen.getByText("Login")).toHaveAttribute("href", "/login");
  });

  it("renders image selector", () => {
    renderWithRouter(<SignUp />);
    expect(screen.getByTestId("image-selector")).toBeInTheDocument();
  });
});
