import {
  loginRequest,
  registerRequest,
  meRequest,
  logoutRequest,
} from "../api/authApi";

import { safeApi } from "@/lib/safeApi";

import {
  loginResponseSchema,
  registerResponseSchema,
  meResponseSchema,
} from "../model/authContract";

import { useAuthStore } from "../model/authStore";
import { queryClient } from "@/lib/queryClient";
import { authKeys } from "../model/authKeys";
import { authBootstrap } from "./authBootstrap";

export const login = async (email, password) => {
  const auth = await safeApi(
    loginRequest({ email, password }),
    loginResponseSchema,
  );

  const { accessToken } = auth.value;

  const store = useAuthStore.getState();

  store.setToken(accessToken);

  store.setUser(null);

  store.setStatus("loading");

  await authBootstrap();

  return auth;
};

export const register = async (form) => {
  return await safeApi(registerRequest(form), registerResponseSchema);
};

export const getMe = async () => {
  const res = await safeApi(meRequest(), meResponseSchema);

  return res.value;
};

export const logout = async () => {
  try {
    await logoutRequest();
  } catch {}

  useAuthStore.getState().logout();

  queryClient.clear();
};

import {
  forgotPasswordRequest,
  resetPasswordRequest,
  changePasswordRequest,
} from "../api/authApi";

export const forgotPassword = async (email) => {
  return await forgotPasswordRequest(email);
};

export const resetPassword = async (data) => {
  const res = await resetPasswordRequest(data);
  return res.data;
};

export const changePassword = async (data) => {
  const res = await changePasswordRequest(data);
  return res.data;
};
