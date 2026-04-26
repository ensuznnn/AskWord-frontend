import { api } from "@/lib/api";

export async function refreshToken() {
  const res = await api.post("/auth/refresh-token");

  const data = res.data;

  if (!data?.isSuccess || !data?.value?.accessToken) {
    throw new Error("Refresh failed");
  }

  return data.value.accessToken;
}
