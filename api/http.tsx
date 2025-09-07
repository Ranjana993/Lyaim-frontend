// api/http.ts
import axios from "axios";
import { getCookie } from "@/utils/cookies";

// Create axios instance with default config
const http = axios.create({
  baseURL: "https://lyaim-be-0yt2.onrender.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor to include auth token
http.interceptors.request.use(
  (config) => {
    const token = getCookie("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// API functions
export const api = {
  // Register user
  register: (userData: {
    username: string;
    email: string;
    password: string;
    referralCode?: string;
  }) => {
    return http.post("/signup", userData);
  },
  // Sign in user
  signIn: (credentials: { email: string; password: string }) => {
    return http.post("/login", credentials);
  },
  // Get user profile
  getProfile: () => {
    return http.get("/profile");
  },
  // Add other API calls here as needed
};

export default http;
