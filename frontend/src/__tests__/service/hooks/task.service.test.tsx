import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import {
  useCreateTask,
  useUpdateTask,
  useDeleteTask,
  useGetTaskById,
} from "@/service/hooks/task.service";
import { TANSTACK_KEYS } from "@/service/endpoints";

vi.mock("@/config/axios", () => ({
  axiosClient: vi.fn(),
}));

vi.mock("react-hot-toast", () => ({
  default: { success: vi.fn(), error: vi.fn() },
}));

import { axiosClient } from "@/config/axios";
import toast from "react-hot-toast";

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  const invalidateQueries = vi.spyOn(queryClient, "invalidateQueries");
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return { Wrapper, invalidateQueries };
};

describe("task.service hooks", () => {
  beforeEach(() => {
    vi.mocked(axiosClient).mockReset();
    vi.mocked(toast.success).mockReset();
    vi.mocked(toast.error).mockReset();
  });

  describe("useCreateTask", () => {
    it("shows a success toast and invalidates task queries", async () => {
      vi.mocked(axiosClient).mockResolvedValue({});
      const { Wrapper, invalidateQueries } = createWrapper();

      const { result } = renderHook(() => useCreateTask(), { wrapper: Wrapper });
      result.current.mutate({ title: "New task", taskId: "task-1" });

      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      expect(toast.success).toHaveBeenCalledWith("Task updated successfully");
      expect(invalidateQueries).toHaveBeenCalledWith({
        queryKey: [TANSTACK_KEYS.TASK.ALL],
      });
      expect(invalidateQueries).toHaveBeenCalledWith({
        queryKey: [TANSTACK_KEYS.TASK.DETAIL, "task-1"],
      });
    });

    it("shows the server error message on failure", async () => {
      vi.mocked(axiosClient).mockRejectedValue({
        response: { data: { message: "Title is required" } },
      });
      const { Wrapper } = createWrapper();

      const { result } = renderHook(() => useCreateTask(), { wrapper: Wrapper });
      result.current.mutate({ title: "" });

      await waitFor(() => expect(result.current.isError).toBe(true));
      expect(toast.error).toHaveBeenCalledWith("Title is required");
    });

    it("falls back to a generic error message", async () => {
      vi.mocked(axiosClient).mockRejectedValue(new Error("network down"));
      const { Wrapper } = createWrapper();

      const { result } = renderHook(() => useCreateTask(), { wrapper: Wrapper });
      result.current.mutate({ title: "" });

      await waitFor(() => expect(result.current.isError).toBe(true));
      expect(toast.error).toHaveBeenCalledWith("Failed to create task");
    });
  });

  describe("useUpdateTask", () => {
    it("shows a success toast and invalidates task queries", async () => {
      vi.mocked(axiosClient).mockResolvedValue({});
      const { Wrapper, invalidateQueries } = createWrapper();

      const { result } = renderHook(() => useUpdateTask(), { wrapper: Wrapper });
      result.current.mutate({ taskId: "task-1", data: { title: "Updated" } });

      await waitFor(() => expect(result.current.isSuccess).toBe(true));
      expect(toast.success).toHaveBeenCalledWith("Task updated successfully");
      expect(invalidateQueries).toHaveBeenCalledWith({
        queryKey: [TANSTACK_KEYS.TASK.ALL, TANSTACK_KEYS.TASK.DETAIL],
      });
    });

    it("shows an error toast on failure", async () => {
      vi.mocked(axiosClient).mockRejectedValue({
        response: { data: { message: "Cannot update" } },
      });
      const { Wrapper } = createWrapper();

      const { result } = renderHook(() => useUpdateTask(), { wrapper: Wrapper });
      result.current.mutate({ taskId: "task-1", data: {} });

      await waitFor(() => expect(result.current.isError).toBe(true));
      expect(toast.error).toHaveBeenCalledWith("Cannot update");
    });
  });

  describe("useDeleteTask", () => {
    it("shows a success toast and invalidates task queries", async () => {
      vi.mocked(axiosClient).mockResolvedValue({});
      const { Wrapper, invalidateQueries } = createWrapper();

      const { result } = renderHook(() => useDeleteTask(), { wrapper: Wrapper });
      result.current.mutate("task-1");

      await waitFor(() => expect(result.current.isSuccess).toBe(true));
      expect(toast.success).toHaveBeenCalledWith("Task deleted successfully");
      expect(invalidateQueries).toHaveBeenCalledWith({
        queryKey: [TANSTACK_KEYS.TASK.ALL, TANSTACK_KEYS.TASK.DETAIL],
      });
    });

    it("shows an error toast on failure", async () => {
      vi.mocked(axiosClient).mockRejectedValue({
        response: { data: { message: "Cannot delete" } },
      });
      const { Wrapper } = createWrapper();

      const { result } = renderHook(() => useDeleteTask(), { wrapper: Wrapper });
      result.current.mutate("task-1");

      await waitFor(() => expect(result.current.isError).toBe(true));
      expect(toast.error).toHaveBeenCalledWith("Cannot delete");
    });
  });

  describe("useGetTaskById", () => {
    it("is disabled when taskId is empty", () => {
      const { Wrapper } = createWrapper();
      const { result } = renderHook(() => useGetTaskById(""), { wrapper: Wrapper });

      expect(result.current.fetchStatus).toBe("idle");
      expect(axiosClient).not.toHaveBeenCalled();
    });

    it("fetches when taskId is provided", async () => {
      vi.mocked(axiosClient).mockResolvedValue({ _id: "task-1", title: "Task" });
      const { Wrapper } = createWrapper();
      const { result } = renderHook(() => useGetTaskById("task-1"), { wrapper: Wrapper });

      await waitFor(() => expect(result.current.isSuccess).toBe(true));
      expect(axiosClient).toHaveBeenCalled();
    });
  });
});
