import { api } from "./api";
import { useAuthStore } from "@/features/auth/model/authStore";
import { refreshToken } from "@/features/auth/api/refreshToken";
import { normalizeApiError } from "./normalizeApiError";

let isRefreshing = false;
let queue = [];

const processQueue = (error, newToken) => {
  queue.forEach(({ resolve, reject, original }) => {
    if (error) return reject(error);

    original.headers.Authorization = `Bearer ${newToken}`;
    resolve(api(original));
  });

  queue = [];
};

export const setupInterceptors = () => {
  api.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  api.interceptors.response.use(
    (res) => res,
    async (error) => {
      const original = error.config;

      if (error.response?.status === 401 && !original._retry) {
        original._retry = true;

        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            queue.push({ resolve, reject, original });
          });
        }

        isRefreshing = true;

        try {
          const newToken = await refreshToken();

          useAuthStore.getState().setToken(newToken);

          processQueue(null, newToken);

          original.headers.Authorization = `Bearer ${newToken}`;
          return api(original);
        } catch (err) {
          processQueue(err, null);
          useAuthStore.getState().logout();
          return Promise.reject(normalizeApiError(err));
        } finally {
          isRefreshing = false;
        }
      }

      return Promise.reject(normalizeApiError(error));
    },
  );
};
