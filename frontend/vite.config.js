import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // changeOrigin rewrites the Host header to match the target (localhost:5000)
      // instead of forwarding the browser's original localhost:5173 — without this,
      // the backend builds absolute URLs (e.g. uploaded image links) using the wrong host.
      "/api": { target: "http://localhost:5000", changeOrigin: true },
      "/uploads": { target: "http://localhost:5000", changeOrigin: true },
    },
  },
});
