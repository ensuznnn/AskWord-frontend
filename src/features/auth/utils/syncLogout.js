import { queryClient } from "@/lib/queryClient";
import { useAuthStore } from "@/features/auth/model/authStore";

const KEY = "logout";

export const setupLogoutSync = () => {
  window.addEventListener("storage", (event) => {
    if (event.key === KEY) handleGlobalLogout();
  });
};

export const broadcastLogout = () => {
  localStorage.setItem(KEY, Date.now().toString());
};

export const handleGlobalLogout = () => {
  useAuthStore.getState().logout();
  queryClient.clear();
  localStorage.removeItem(KEY);
};
