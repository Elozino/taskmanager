import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import { useGetAllUsers, useUpdateUserRole } from "@/service/hooks/user.service";
import { TANSTACK_KEYS } from "@/service/endpoints";

vi.mock("@/config/axios", () => ({
  axiosClient: vi.fn(),
}));

vi.mock("@/config/toast", () => ({
  showToast: vi.fn(),
}));

import { axiosClient } from "@/config/axios";
import { showToast } from "@/config/toast";
import { queryClient as singletonQueryClient } from "@/config/tanstack-query";

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return Wrapper;
};

describe("user.service hooks", () => {
  beforeEach(() => {
    vi.mocked(axiosClient).mockReset();
    vi.mocked(showToast).mockReset();
  });

  describe("useGetAllUsers", () => {
    it("fetches all users", async () => {
      const users = [{ _id: "u1", name: "User One" }];
      vi.mocked(axiosClient).mockResolvedValue(users);

      const { result } = renderHook(() => useGetAllUsers(), { wrapper: createWrapper() });

      await waitFor(() => expect(result.current.isSuccess).toBe(true));
      expect(result.current.data).toEqual(users);
    });
  });

  describe("useUpdateUserRole", () => {
    it("shows a success toast and invalidates the users list on success", async () => {
      const invalidateQueries = vi.spyOn(singletonQueryClient, "invalidateQueries");
      vi.mocked(axiosClient).mockResolvedValue({
        message: "Admin access granted successfully",
        user: { _id: "u1", role: "admin" },
      });

      const { result } = renderHook(() => useUpdateUserRole(), { wrapper: createWrapper() });
      result.current.mutate({ userId: "u1", role: "admin" });

      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      expect(showToast).toHaveBeenCalledWith(
        "Admin access granted successfully",
        { type: "success" }
      );
      expect(invalidateQueries).toHaveBeenCalledWith({
        queryKey: [TANSTACK_KEYS.USER.ALL_USERS],
      });
    });

    it("shows an error toast on failure", async () => {
      vi.mocked(axiosClient).mockRejectedValue(new Error("Not authorized"));

      const { result } = renderHook(() => useUpdateUserRole(), { wrapper: createWrapper() });
      result.current.mutate({ userId: "u1", role: "admin" });

      await waitFor(() => expect(result.current.isError).toBe(true));
      expect(showToast).toHaveBeenCalledWith("Not authorized", { type: "error" });
    });
  });
});
