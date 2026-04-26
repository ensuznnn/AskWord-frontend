import { safeApi } from "@/lib/safeApi";
import { getProfileRequest, updateProfileRequest } from "./profileApi";

import { profileContract } from "../model/profileContract";

export const getProfile = async () => {
  const res = await getProfileRequest();

  return res.data.value;
};

export const updateProfile = async (payload) => {
  const res = await updateProfileRequest(payload);
  const raw = res.data?.value || res.data;
  return raw;
};
