import axios from "axios";

// All API requests go through this single configured instance.
// The base URL is set by an environment variable so it works
// in both local dev (proxied through Vite) and production.
export const api = axios.create({
  baseURL: "/api/v1",
  headers: { "Content-Type": "application/json" },
  timeout: 10_000,
});

// Global error handler — logs unexpected errors in development.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (import.meta.env.DEV) {
      console.error("[API Error]", error.response?.data ?? error.message);
    }
    return Promise.reject(error);
  }
);
