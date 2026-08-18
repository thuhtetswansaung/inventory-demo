import axios from "axios";

const BASE_URL = import.meta.env.VITE_MODE==="development"? import.meta.env.VITE_API_URL_LOCAL : import.meta.env.VITE_API_URL

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});