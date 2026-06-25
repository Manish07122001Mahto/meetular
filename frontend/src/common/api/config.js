// httpClient.js
import axios from 'axios';
import { BASE_URL } from '../enum/base_url.enum.js';
import { removeAccessToken, setAccessToken } from '../../core/redux/slices/auth.slice.js';
import { authAPI } from './feature/auth/auth.route.js';
import { store } from '../../core/redux/store.js';

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Axios for normal API requests
export const httpClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Axios for refreshing token (uses cookies)
const refreshHttpClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

// Attach accessToken to request
httpClient.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const token = state.auth.accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor for token expiration handling
httpClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      (error?.response && error?.response?.status === 401) ||
      (error?.response?.status === 403 && !originalRequest._retry)
    ) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token) => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              resolve(httpClient(originalRequest));
            },
            reject: (err) => reject(err),
          });
        });
      }

      isRefreshing = true;

      try {
        const res = await refreshHttpClient.post(authAPI.SESSION.REFRESH_ACCESS_TOKEN);
        const newAccessToken = res.data.accessToken;

        store.dispatch(setAccessToken(newAccessToken));
        processQueue(null, newAccessToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return httpClient(originalRequest);
      } catch (err) {
        processQueue(err, null);
        store.dispatch(removeAccessToken());
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);
