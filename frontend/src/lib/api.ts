import axios from "axios";
import { BACKEND_URL } from "../config";

export const api = axios.create({ baseURL: `${BACKEND_URL}/api/v1` });

api.interceptors.request.use((request) => {
  const token = localStorage.getItem("token");
  if (token) request.headers.Authorization = token;
  return request;
});

api.interceptors.response.use(undefined, (error) => {
  if (error.response?.status === 401) {
    localStorage.removeItem("token");
    window.location.assign("/signin");
  }
  return Promise.reject(error);
});

export const errorMessage = (error: unknown) =>
  (axios.isAxiosError(error) && error.response?.data?.message) ||
  "Something went wrong. Please try again.";
