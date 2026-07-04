import { describe, it, expect, vi, beforeAll, afterAll, afterEach, beforeEach } from "vitest";
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { BASE_URL } from "@/service/endpoints";

vi.mock("@/config/storage", () => ({
  getItem: vi.fn(),
  removeItem: vi.fn(),
  setItem: vi.fn(),
}));

import { getItem, removeItem } from "@/config/storage";
import axiosInstance, { axiosClient } from "@/config/axios";

const server = setupServer();

const mockLocation = (pathname: string) => {
  Object.defineProperty(window, "location", {
    value: { pathname, replace: vi.fn() },
    writable: true,
    configurable: true,
  });
};

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

beforeEach(() => {
  vi.mocked(getItem).mockReset();
  vi.mocked(removeItem).mockReset();
  mockLocation("/dashboard");
});

describe("axios interceptors", () => {
  it("attaches Authorization header when a token is present", async () => {
    vi.mocked(getItem).mockReturnValue("abc123");
    server.use(
      http.get(`${BASE_URL}/ping`, ({ request }) =>
        HttpResponse.json({ authorization: request.headers.get("authorization") })
      )
    );

    const res = await axiosInstance.get("/ping");
    expect(res.data.authorization).toBe("Bearer abc123");
  });

  it("omits the Authorization header when there is no token", async () => {
    vi.mocked(getItem).mockReturnValue(null);
    server.use(
      http.get(`${BASE_URL}/ping`, ({ request }) =>
        HttpResponse.json({ authorization: request.headers.get("authorization") })
      )
    );

    const res = await axiosInstance.get("/ping");
    expect(res.data.authorization).toBeNull();
  });

  it("redirects to login on a 401 outside auth pages/endpoints", async () => {
    mockLocation("/dashboard");
    server.use(
      http.get(`${BASE_URL}/tasks`, () =>
        HttpResponse.json({ message: "Unauthorized" }, { status: 401 })
      )
    );

    await expect(axiosInstance.get("/tasks")).rejects.toBeDefined();

    expect(removeItem).toHaveBeenCalledWith("token");
    expect(window.location.replace).toHaveBeenCalledWith("/login");
  });

  it("does not redirect on a 401 while already on an auth page", async () => {
    mockLocation("/login");
    server.use(
      http.get(`${BASE_URL}/tasks`, () =>
        HttpResponse.json({ message: "Unauthorized" }, { status: 401 })
      )
    );

    await expect(axiosInstance.get("/tasks")).rejects.toBeDefined();

    expect(removeItem).not.toHaveBeenCalled();
    expect(window.location.replace).not.toHaveBeenCalled();
  });

  it("does not redirect on a 401 from an auth endpoint", async () => {
    mockLocation("/dashboard");
    server.use(
      http.post(`${BASE_URL}/auth/login`, () =>
        HttpResponse.json({ message: "Invalid credentials" }, { status: 401 })
      )
    );

    await expect(axiosInstance.post("/auth/login")).rejects.toBeDefined();

    expect(removeItem).not.toHaveBeenCalled();
    expect(window.location.replace).not.toHaveBeenCalled();
  });

  it("does not mask 500 responses before axiosClient can read them", async () => {
    server.use(
      http.get(`${BASE_URL}/boom`, () =>
        HttpResponse.json({ message: "kaboom" }, { status: 500 })
      )
    );

    await expect(axiosInstance.get("/boom")).rejects.toThrow(/500/);
  });
});

describe("axiosClient", () => {
  it("surfaces the server-provided error message", async () => {
    server.use(
      http.get(`${BASE_URL}/bad-request`, () =>
        HttpResponse.json({ message: "Bad input" }, { status: 400 })
      )
    );

    await expect(
      axiosClient({ method: "GET", url: "/bad-request" })
    ).rejects.toThrow("Bad input");
  });

  it("surfaces server messages from 500 responses", async () => {
    server.use(
      http.get(`${BASE_URL}/server-error`, () =>
        HttpResponse.json({ message: "Cloudinary is not configured" }, { status: 500 })
      )
    );

    await expect(
      axiosClient({ method: "GET", url: "/server-error" })
    ).rejects.toThrow("Cloudinary is not configured");
  });

  it("surfaces nested server error messages", async () => {
    server.use(
      http.get(`${BASE_URL}/nested-error`, () =>
        HttpResponse.json(
          { error: { message: "Upload preset is invalid" } },
          { status: 500 }
        )
      )
    );

    await expect(
      axiosClient({ method: "GET", url: "/nested-error" })
    ).rejects.toThrow("Upload preset is invalid");
  });

  it("falls back to the axios error message when the server sends none", async () => {
    server.use(
      http.get(`${BASE_URL}/not-found`, () => HttpResponse.json({}, { status: 404 }))
    );

    await expect(
      axiosClient({ method: "GET", url: "/not-found" })
    ).rejects.toThrow(/404/);
  });

  it("explains failures where the browser receives no response", async () => {
    server.use(
      http.get(`${BASE_URL}/network-failure`, () => HttpResponse.error())
    );

    await expect(
      axiosClient({ method: "GET", url: "/network-failure" })
    ).rejects.toThrow(
      "No response from server. Check your connection, API URL, or CORS settings and try again."
    );
  });

  it("resolves with the response data on success", async () => {
    server.use(
      http.get(`${BASE_URL}/ok`, () => HttpResponse.json({ hello: "world" }))
    );

    const data = await axiosClient<{ hello: string }>({ method: "GET", url: "/ok" });
    expect(data).toEqual({ hello: "world" });
  });
});
