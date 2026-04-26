import { Navigate } from "react-router-dom";
import { useAuthStore } from "@/features/auth/model/authStore";
import { AUTH_STATE } from "@/features/auth/model/authState";

export default function GuestRoute({ children }) {
  const status = useAuthStore((s) => s.status);
  const user = useAuthStore((s) => s.user);

  const isAuth = status === AUTH_STATE.AUTHENTICATED && !!user;

  if (isAuth) {
    return <Navigate to="/" replace />;
  }

  return children;
}
