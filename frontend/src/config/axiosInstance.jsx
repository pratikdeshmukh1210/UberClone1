import axios from "axios" ;
import { store } from "../store/store";
import { logout } from "../modules/auth/AuthSlice";

const PRODUCTION_BACKEND_URL = "https://uberclone1-aalq.onrender.com";

export const getBackendUrl = () => {
  const envUrl = import.meta.env.VITE_BACKEND_URL || import.meta.env.VITE_API_BASE_URL?.replace(/\/api\/?$/, "");
  
  if (envUrl) {
    const cleanUrl = envUrl.replace(/\/$/, "");
    if (cleanUrl === "https://uberclone1-9qzy.onrender.com") {
      return PRODUCTION_BACKEND_URL;
    }
    return cleanUrl;
  }
  
  if (import.meta.env.DEV) {
    return "http://localhost:3000";
  }
  
  return PRODUCTION_BACKEND_URL;
};

const getApiBaseUrl = () => {
  const backendUrl = getBackendUrl();
  return `${backendUrl}/api`;
};

export const axiosInstance = axios.create({
    baseURL: getApiBaseUrl(),
    withCredentials: true,
    timeout: 65000
});

// Add interceptor to attach token to all requests
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token && token !== "undefined" && token !== "null") {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle token expiration/invalidation
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      store.dispatch(logout());
    }
    return Promise.reject(error);
  }
);