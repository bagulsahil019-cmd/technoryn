import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

// fileURLToPath converts the file:// URL from import.meta.url into a
// proper OS-native path, handling spaces and special characters on Windows.
const src = fileURLToPath(new URL("./src", import.meta.url));
const shared = fileURLToPath(new URL("../shared/src/index.ts", import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": src,
      "@technoryn/shared": shared,
    },
  },
  server: {
    port: 5173,
    proxy: {
      // Proxy /api requests to the Express server during development
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  },
});
