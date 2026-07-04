import { BASE_URL } from "@/service/endpoints";
import axios, { AxiosRequestConfig } from "axios";
import { getItem, removeItem } from "./storage";

const AUTH_PAGES = ["/login", "/signup"];
const AUTH_ENDPOINTS = ["/auth/login", "/auth/register"];

const isAuthPage = () => AUTH_PAGES.includes(window.location.pathname);

const isAuthEndpoint = (url?: string) =>
  Boolean(url && AUTH_ENDPOINTS.some((endpoint) => url.includes(endpoint)));

class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApiError";
  }
}

export const isApiError = (error: unknown): error is Error =>
  error instanceof Error && error.name === "ApiError";

const getApiErrorMessage = (data: unknown) => {
  if (!data || typeof data !== "object") return null;

  const responseData = data as {
    message?: unknown;
    error?: unknown;
    errors?: unknown;
  };

  if (typeof responseData.message === "string") {
    return responseData.message;
  }

  if (
    responseData.error &&
    typeof responseData.error === "object" &&
    "message" in responseData.error &&
    typeof responseData.error.message === "string"
  ) {
    return responseData.error.message;
  }

  if (Array.isArray(responseData.errors)) {
    const firstError = responseData.errors.find(Boolean);
    if (typeof firstError === "string") return firstError;
    if (
      firstError &&
      typeof firstError === "object" &&
      "message" in firstError &&
      typeof firstError.message === "string"
    ) {
      return firstError.message;
    }
  }

  return null;
};

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 60_000,
  timeoutErrorMessage: "Request timed out, check internet and try again",
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getItem("token");

    if (token) config.headers.Authorization = `Bearer ${token}`;
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        const shouldRedirectToLogin =
          !isAuthPage() && !isAuthEndpoint(error.config?.url);

        if (shouldRedirectToLogin) {
          removeItem("token");
          window.location.replace("/login");
        }
      }
    } else if (error?.code === "ECONNABORTED") {
      return Promise.reject(
        new Error(
          "Request timed out. Please check your internet connection and try again."
        )
      );
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;

export async function axiosClient<T>(config: AxiosRequestConfig): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 60_000); // 60 seconds timeout

  try {
    const response = await axiosInstance<T>({
      ...config,
      signal: controller.signal,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      // Handle timeout errors first
      if (error.name === "AbortError" || error.code === "ECONNABORTED") {
        throw new Error(
          "Request timed out. Please check your internet connection and try again."
        );
      }

      const apiErrorMessage = getApiErrorMessage(error.response?.data);
      if (apiErrorMessage) {
        throw new ApiError(apiErrorMessage);
      }

      if (error.request && !error.response) {
        throw new Error(
          "No response from server. Check your connection, API URL, or CORS settings and try again."
        );
      }

      // Default Axios error
      throw new Error(error.message);
    }

    if (error instanceof Error) {
      throw error;
    }

    // Non-Axios errors (edge cases)
    throw new Error("An unexpected error occurred. Please try again.");
  } finally {
    clearTimeout(timeoutId);
  }
}
