import axios from 'axios';

const isDev = import.meta.env.DEV;

const rawBackendUrl = isDev
  ? `${window.location.protocol}//${window.location.hostname}:8000`
  : import.meta.env.VITE_BACKEND_URL || 'https://server-d8dt.onrender.com';

export const BACKEND_URL = String(rawBackendUrl).replace(/\/+$/, '');

const api = axios.create({
  baseURL: `${BACKEND_URL}/api`,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
