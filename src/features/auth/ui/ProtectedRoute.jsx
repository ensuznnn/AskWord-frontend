import { Navigate, useLocation } from "react-router-dom";
import { useAuthState } from "../model/useAuthState";
import { AUTH_STATE } from "../model/authState";
import { useAuthStore } from "../model/authStore";

export default function ProtectedRoute({ children }) {
  const state = useAuthState();
  const isReady = useAuthStore((s) => s.isReady);
  const location = useLocation();

  if (!isReady || state === AUTH_STATE.LOADING) {
    return <div>Loading...</div>;
  }

  if (state === AUTH_STATE.GUEST) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}
