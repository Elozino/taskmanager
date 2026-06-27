import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useAuthContext } from "@/context/AuthContext";
import AuthContext from "@/context/AuthContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

vi.mock("@/service/hooks/auth.service", () => ({
  useGetProfile: () => ({
    data: null,
    isLoading: false,
  }),
}));

const TestComponent = () => {
  const { user, appLoading, clearUser } = useAuthContext();
  return (
    <div>
      <span data-testid="loading">{String(appLoading)}</span>
      <span data-testid="user">{user?.name ?? "no user"}</span>
      <button onClick={clearUser}>Clear</button>
    </div>
  );
};

const renderWithProviders = (ui: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <AuthContext>{ui}</AuthContext>
    </QueryClientProvider>
  );
};

describe("AuthContext", () => {
  it("provides default state", () => {
    renderWithProviders(<TestComponent />);
    expect(screen.getByTestId("user")).toHaveTextContent("no user");
  });

  it("clearUser resets user to null", async () => {
    const user = userEvent.setup();
    renderWithProviders(<TestComponent />);
    await user.click(screen.getByText("Clear"));
    expect(screen.getByTestId("user")).toHaveTextContent("no user");
  });

  it("throws error when useAuthContext is used outside provider", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => {
      render(<TestComponent />);
    }).toThrow("useAuthContext must be used within a AuthContextProvider");
    consoleError.mockRestore();
  });
});
