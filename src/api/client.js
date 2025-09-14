import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

API.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("API Error:", err?.response?.status, err?.response?.data || err.message);
    return Promise.reject(err);
  }
);

export default API;
