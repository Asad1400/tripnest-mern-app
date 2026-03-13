import axios, { AxiosError, AxiosRequestConfig } from 'axios';

type RetryConfig = AxiosRequestConfig & {
  _retry?: boolean;
  _skipAuthRefresh?: boolean;
};

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_SERVER_URI,
  withCredentials: true,
});

let isRefreshing = false;
let refreshSubscribers: Array<(err?: any) => void> = [];

const handleLogout = () => {
  if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
    window.location.href = '/login';
  }
};

const subscribeTokenRefresh = (cb: (err?: any) => void) => {
  refreshSubscribers.push(cb);
};

const notifySubscribers = (err?: any) => {
  refreshSubscribers.forEach((cb) => cb(err));
  refreshSubscribers = [];
};

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryConfig | undefined;

    // If we don't have a config, just reject
    if (!originalRequest) return Promise.reject(error);

    const status = error.response?.status;

    // Only handle 401 here
    if (status !== 401) return Promise.reject(error);

    // Never try to refresh for refresh request itself
    if (originalRequest._skipAuthRefresh) return Promise.reject(error);

    // Prevent infinite retry
    if (originalRequest._retry) {
      handleLogout();
      return Promise.reject(error);
    }

    // If a refresh is already running, queue this request
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        subscribeTokenRefresh((err) => {
          if (err) return reject(err);
          originalRequest._retry = true;
          resolve(axiosInstance(originalRequest));
        });
      });
    }

    // Start refresh
    originalRequest._retry = true;
    isRefreshing = true;

    try {
      // IMPORTANT: mark refresh request to skip interceptor refresh logic
      await axiosInstance.post(
        '/api/v1/auth/refresh-access-token',
        {},
        { _skipAuthRefresh: true } as any
      );

      isRefreshing = false;
      notifySubscribers();

      return axiosInstance(originalRequest);
    } catch (refreshErr) {
      isRefreshing = false;
      notifySubscribers(refreshErr);
      handleLogout();
      return Promise.reject(refreshErr);
    }
  }
);

export default axiosInstance;
