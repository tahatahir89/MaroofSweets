import axios from "axios";

// In dev, Vite's proxy (see vite.config.js) forwards "/api" to localhost:5000.
// In production there is no proxy, so we need the real backend URL —
// set VITE_API_URL in Vercel's env vars to e.g. https://your-app.up.railway.app/api
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("ms_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
