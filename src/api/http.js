import axios from "axios";

export const http = axios.create({
  baseURL: process.env.VUE_APP_API_BASE || "",
  timeout: 15000
});

http.interceptors.response.use(
  (res) => res,
  (error) => Promise.reject(error)
);

