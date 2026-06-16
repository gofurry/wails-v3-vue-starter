import axios from "axios";
import type { AxiosError, AxiosRequestConfig } from "axios";

import { useAppStore } from "../../stores/app";

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "",
  timeout: 15000,
});

httpClient.interceptors.request.use((config) => {
  const appStore = useAppStore();

  if (appStore.token) {
    config.headers.Authorization = `Bearer ${appStore.token}`;
  }

  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
);

export interface HttpError {
  message: string;
  status?: number;
  data?: unknown;
}

export function normalizeHttpError(error: unknown): HttpError {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError;

    return {
      message: axiosError.message,
      status: axiosError.response?.status,
      data: axiosError.response?.data,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
    };
  }

  return {
    message: "Unexpected request error",
    data: error,
  };
}

export const request = {
  get<T>(url: string, config?: AxiosRequestConfig) {
    return httpClient.get<T>(url, config).then((response) => response.data);
  },
  post<T, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig<D>) {
    return httpClient.post<T>(url, data, config).then((response) => response.data);
  },
  put<T, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig<D>) {
    return httpClient.put<T>(url, data, config).then((response) => response.data);
  },
  delete<T>(url: string, config?: AxiosRequestConfig) {
    return httpClient.delete<T>(url, config).then((response) => response.data);
  },
};
