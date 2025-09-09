import { BASE_URL } from "@/service/endpoints";
import axios, { AxiosRequestConfig } from "axios";
import { getItem } from "./storage";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
  timeoutErrorMessage: "Request timed out, check internet and try again",
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getItem("token");

    if (token) config.headers.Authorization = `Bearer ${token}`;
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
        window.location.href = "/login";
      } else if (error?.response.status === 500) {
        return Promise.reject(
          new Error("A server error occurred. Please try again later.")
        );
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

      // If server sent a response with an error message
      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }

      // Default Axios error
      throw new Error(error.message);
    }

    // Non-Axios errors (edge cases)
    throw new Error("An unexpected error occurred. Please try again.");
  } finally {
    clearTimeout(timeoutId);
  }
}
