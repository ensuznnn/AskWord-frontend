import { useAuthStore } from "./authStore";
import { AUTH_STATE } from "./authState";

export const useAuthState = () => {
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const isReady = useAuthStore((s) => s.isReady);

  if (!isReady) return AUTH_STATE.LOADING;
  if (!token) return AUTH_STATE.GUEST;
  if (token && !user) return AUTH_STATE.SESSION;

  return AUTH_STATE.AUTHENTICATED;
};
