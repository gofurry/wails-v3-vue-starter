import axios from "axios";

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
