import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import PrivateRoutes from "@/routes/PrivateRoutes";

const mockUseAuthContext = vi.fn();
vi.mock("@/context/AuthContext", () => ({
  useAuthContext: () => mockUseAuthContext(),
}));

const renderWithRoutes = (allowedRoles: ("admin" | "member")[], initialPath = "/private") => {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Routes>
        <Route path="/login" element={<div>Login Page</div>} />
        <Route path="/admin/dashboard" element={<div>Admin Dashboard</div>} />
        <Route path="/user/dashboard" element={<div>User Dashboard</div>} />
        <Route path="/private" element={<PrivateRoutes allowedRoles={allowedRoles} />}>
          <Route index element={<div>Protected Content</div>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
};

describe("PrivateRoutes", () => {
  it("renders the loading state while the session is being resolved", () => {
    mockUseAuthContext.mockReturnValue({ user: null, appLoading: true });

    renderWithRoutes(["admin"]);

    expect(screen.getByText("Preparing StellarOps")).toBeInTheDocument();
    expect(screen.queryByText("Protected Content")).not.toBeInTheDocument();
  });

  it("redirects to /login when there is no user", () => {
    mockUseAuthContext.mockReturnValue({ user: null, appLoading: false });

    renderWithRoutes(["admin"]);

    expect(screen.getByText("Login Page")).toBeInTheDocument();
  });

  it("redirects a member to the user dashboard when the route requires admin", () => {
    mockUseAuthContext.mockReturnValue({
      user: { role: "member" },
      appLoading: false,
    });

    renderWithRoutes(["admin"]);

    expect(screen.getByText("User Dashboard")).toBeInTheDocument();
  });

  it("redirects an admin to the admin dashboard when the route requires member", () => {
    mockUseAuthContext.mockReturnValue({
      user: { role: "admin" },
      appLoading: false,
    });

    renderWithRoutes(["member"]);

    expect(screen.getByText("Admin Dashboard")).toBeInTheDocument();
  });

  it("renders the nested route when the role is allowed", () => {
    mockUseAuthContext.mockReturnValue({
      user: { role: "admin" },
      appLoading: false,
    });

    renderWithRoutes(["admin"]);

    expect(screen.getByText("Protected Content")).toBeInTheDocument();
  });
});
