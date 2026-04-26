import { api } from "@/lib/api";
import { loginToBackend, registerToBackend } from "../model/authMappers";

export const loginRequest = (data) =>
  api.post("/auth/login", loginToBackend(data));

export const registerRequest = (data) =>
  api.post("/auth/register", registerToBackend(data));

export const meRequest = () => api.get("/users/current");

export const logoutRequest = () => api.post("/auth/logout");

export const forgotPasswordRequest = (email) =>
  api.post("/auth/forgot-password", {
    email: email,
  });

export const resetPasswordRequest = (data) =>
  api.post("/auth/reset-password", data);

export const changePasswordRequest = (data) =>
  api.post("/user-profile/change-password", data);
