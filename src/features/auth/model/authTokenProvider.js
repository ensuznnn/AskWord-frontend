import { useAuthStore } from "./authStore";

export const authTokenProvider = {
  getToken: () => useAuthStore.getState().token,

  setToken: (token) => useAuthStore.getState().setToken(token),

  logout: () => useAuthStore.getState().logout(),
};
