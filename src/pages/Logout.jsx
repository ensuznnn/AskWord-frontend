import Button from "@/components/Button";
import { useAuthStore } from "@/store/useAuthStore";
import { triggerLogout } from "@/features/auth/authSession";

export default function Logout() {
  const logoutState = useAuthStore((s) => s.logout);

  const handleLogout = () => {
    logoutState();
    triggerLogout();
  };

  return (
    <Button onClick={handleLogout} variant="secondary">
      Log out
    </Button>
  );
}
