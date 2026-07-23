import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;

    if (status === 401) {
      localStorage.removeItem("authToken");
      localStorage.removeItem("authUser");
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }

    if (status === 403 && typeof window !== "undefined") {
      window.alert("You do not have permission to perform this action.");
    }

    return Promise.reject(error);
  }
);

export default api;