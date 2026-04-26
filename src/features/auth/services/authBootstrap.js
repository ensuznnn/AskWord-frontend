import { refreshToken } from "../api/refreshToken";
import { meRequest } from "../api/authApi";
import { safeApi } from "@/lib/safeApi";
import { meResponseSchema } from "../model/authContract";
import { useAuthStore } from "../model/authStore";
import { AUTH_STATE } from "../model/authState";

export const authBootstrap = async () => {
  const { setToken, setUser, setStatus, setReady, logout } =
    useAuthStore.getState();

  setStatus(AUTH_STATE.LOADING);

  try {
    const token = await refreshToken();
    setToken(token);

    const res = await meRequest();
    const data = await safeApi(res.data, meResponseSchema);

    const user = data.value;

    if (user) {
      setUser(user);
      setStatus(AUTH_STATE.AUTHENTICATED);
    } else {
      setUser(null);
      setStatus(AUTH_STATE.GUEST);
    }
  } catch {
    logout();
  } finally {
    setReady(true);
  }
};
