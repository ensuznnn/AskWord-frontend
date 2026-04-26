import { create } from "zustand";
import { AUTH_STATE } from "./authState";

export const useAuthStore = create((set, get) => ({
  token: null,
  user: null,
  status: AUTH_STATE.LOADING,
  isReady: false,

  setToken: (token) => set({ token }),

  setUser: (user) => set({ user }),

  setStatus: (status) => set({ status }),

  setReady: (value) => set({ isReady: value }),

  logout: () =>
    set({
      token: null,
      user: null,
      status: AUTH_STATE.GUEST,
      isReady: true,
    }),

  hydrateAuth: (token, user = null) =>
    set({
      token,
      user,
      status: user ? AUTH_STATE.AUTHENTICATED : AUTH_STATE.SESSION,
    }),
}));
