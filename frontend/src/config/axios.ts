import { BASE_URL } from "@/service/endpoints";
import axios, { AxiosRequestConfig } from "axios";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
  timeoutErrorMessage: "Request timed out, check internet and try again",
});

axiosInstance.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default axiosInstance;

export const axiosClient = async <T>(config: AxiosRequestConfig) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 60000);

  try {
    const response = await axiosInstance<T>({
      ...config,
      signal: controller.signal,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.name === 'AbortError') {
        throw new Error('Request timed out after 60 seconds');
      } else if(error.code === 'ECONNABORTED') {
        throw new Error('Request timed out, check internet and try again');
      }
      throw error;
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
};
