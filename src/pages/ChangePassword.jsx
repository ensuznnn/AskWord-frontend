import { useState } from "react";
import Button from "../components/Button";
import { useAuthStore } from "@/features/auth/model/authStore";
import { useChangePassword } from "@/features/auth/hooks/useChangePassword";
import { useNavigate } from "react-router-dom";
import { logout } from "@/features/auth/services/authService";

export default function ChangePassword() {
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { mutate, isPending } = useChangePassword();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) return;
    if (newPassword !== confirmPassword) return;

    mutate(
      {
        currentPassword,
        newPassword,
      },
      {
        onSuccess: async () => {
          // 1️⃣ SUCCESS MESSAGE (UI unchanged area already shows message OR you can extend)
          console.log("Password changed successfully");

          // 2️⃣ WAIT 1-2 SECONDS (UX smoothing)
          setTimeout(async () => {
            await logout(); // clear auth session
            navigate("/login"); // redirect
          }, 1200);
        },
      },
    );
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center text-white/60 text-lg">
        You must be logged in to change your password.
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center px-4">
      <div className="w-full max-w-md p-6 bg-gray-800 rounded-xl shadow-lg border border-gray-700">
        <h1 className="text-2xl font-semibold text-white mb-4 text-center">
          Change Password
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full p-3 rounded-lg border border-gray-600 bg-gray-900 text-white"
          />

          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full p-3 rounded-lg border border-gray-600 bg-gray-900 text-white"
          />

          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full p-3 rounded-lg border border-gray-600 bg-gray-900 text-white"
          />

          <Button type="submit" disabled={isPending}>
            {isPending ? "Updating..." : "Change Password"}
          </Button>
        </form>
      </div>
    </div>
  );
}
