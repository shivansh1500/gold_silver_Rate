import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

export const getDashboard = () => api.get('/dashboard');
export const getMetal = (symbol) => api.get(`/metals/${symbol}`);
export const getHistory = (symbol, period = '7d') =>
  api.get(`/history/${symbol}`, { params: { period } });
export const updateRefreshInterval = (refreshIntervalHours) =>
  api.put('/settings/refresh-interval', { refreshIntervalHours });

export default api;
