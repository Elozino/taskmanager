import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import {
  useDownloadUsersReport,
  useDownloadTasksReport,
} from "@/service/hooks/report.service";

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
    defaultOptions: { mutations: { retry: false } },
  });
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return Wrapper;
};

describe("report.service hooks", () => {
  let createObjectURL: ReturnType<typeof vi.fn>;
  let revokeObjectURL: ReturnType<typeof vi.fn>;
  let clickSpy: ReturnType<typeof vi.fn<() => void>>;

  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    vi.mocked(axiosClient).mockReset();
    vi.mocked(toast.error).mockReset();

    createObjectURL = vi.fn(() => "blob:mock-url");
    revokeObjectURL = vi.fn();
    Object.defineProperty(window.URL, "createObjectURL", {
      value: createObjectURL,
      writable: true,
    });
    Object.defineProperty(window.URL, "revokeObjectURL", {
      value: revokeObjectURL,
      writable: true,
    });

    clickSpy = vi.fn<() => void>();
    const originalCreateElement = document.createElement.bind(document);
    vi.spyOn(document, "createElement").mockImplementation((tag: string) => {
      const el = originalCreateElement(tag);
      if (tag === "a") el.click = clickSpy;
      return el;
    });
  });

  describe("useDownloadUsersReport", () => {
    it("triggers a file download with the right filename", async () => {
      vi.mocked(axiosClient).mockResolvedValue("fake-binary-data");

      const { result } = renderHook(() => useDownloadUsersReport(), {
        wrapper: createWrapper(),
      });
      result.current.mutate();

      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      expect(createObjectURL).toHaveBeenCalled();
      expect(clickSpy).toHaveBeenCalled();
      expect(revokeObjectURL).toHaveBeenCalledWith("blob:mock-url");
    });

    it("shows an error toast on failure", async () => {
      vi.mocked(axiosClient).mockRejectedValue(new Error("Download failed"));

      const { result } = renderHook(() => useDownloadUsersReport(), {
        wrapper: createWrapper(),
      });
      result.current.mutate();

      await waitFor(() => expect(result.current.isError).toBe(true));
      expect(toast.error).toHaveBeenCalledWith("Download failed");
    });
  });

  describe("useDownloadTasksReport", () => {
    it("triggers a file download with the right filename", async () => {
      vi.mocked(axiosClient).mockResolvedValue("fake-binary-data");

      const { result } = renderHook(() => useDownloadTasksReport(), {
        wrapper: createWrapper(),
      });
      result.current.mutate();

      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      expect(createObjectURL).toHaveBeenCalled();
      expect(clickSpy).toHaveBeenCalled();
      expect(revokeObjectURL).toHaveBeenCalledWith("blob:mock-url");
    });

    it("shows an error toast on failure", async () => {
      vi.mocked(axiosClient).mockRejectedValue(new Error("Download failed"));

      const { result } = renderHook(() => useDownloadTasksReport(), {
        wrapper: createWrapper(),
      });
      result.current.mutate();

      await waitFor(() => expect(result.current.isError).toBe(true));
      expect(toast.error).toHaveBeenCalledWith("Download failed");
    });
  });
});
