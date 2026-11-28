import axios from "axios";

const rawApiBase = (import.meta.env.VITE_API_BASE_URL || "").trim().replace(/\/+$/, "");
const apiBaseUrl = rawApiBase
  ? rawApiBase.endsWith("/api/v1")
    ? rawApiBase
    : `${rawApiBase}/api/v1`
  : "/api/v1";

// All API requests go through this single configured instance.
// Uses VITE_API_BASE_URL in production and falls back to Vite's /api/v1 proxy locally.
export const api = axios.create({
  baseURL: apiBaseUrl,
  headers: { "Content-Type": "application/json" },
  timeout: 12_000,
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
