import { api } from "@/lib/api";

export const getProfileRequest = () => api.get("/user-profile");

export const updateProfileRequest = (payload) =>
  api.put("/user-profile", payload);
