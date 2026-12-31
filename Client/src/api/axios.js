import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : "http://localhost:5000/api";
const api = axios.create({ baseURL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("briefready:accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Access tokens last 15 minutes: refresh once, then retry
api.interceptors.response.use(undefined, async (error) => {
  const { config, response } = error;
  const refreshToken = localStorage.getItem("briefready:refreshToken");
  if (response?.status !== 401 || config._retried) throw error;
  try {
    if (!refreshToken) throw error;
    const { data } = await axios.post(`${baseURL}/auth/refresh`, { refreshToken });
    localStorage.setItem("briefready:accessToken", data.accessToken);
    localStorage.setItem("briefready:refreshToken", data.refreshToken);
  } catch {
    ["user", "accessToken", "refreshToken"].forEach((k) => localStorage.removeItem(`briefready:${k}`));
    window.location.assign("/login");
    throw error;
  }
  config._retried = true;
  return api(config);
});

export default api;
