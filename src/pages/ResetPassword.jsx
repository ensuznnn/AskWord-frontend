import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../components/Button";
import { useResetPassword } from "@/features/auth/hooks/useResetPassword";

export default function ResetPasswordDebug() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const email = searchParams.get("email");
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { mutate, isPending } = useResetPassword();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !token) return;
    if (password !== confirmPassword) return;

    mutate(
      {
        email,
        token,
        newPassword: password,
      },
      {
        onSuccess: () => {
          toast.success("Password updated successfully 🔐");

          setTimeout(() => {
            navigate("/login", { replace: true });
          }, 1000);
        },

        onError: (err) => {
          toast.error(err?.message || "Reset failed");
        },
      },
    );
  };

  return (
    <div className="flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-gray-800/70 border border-gray-700 rounded-2xl shadow-xl p-6 backdrop-blur">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-semibold text-white">Reset Password</h1>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            placeholder="New password"
            className="p-3 rounded-lg bg-gray-900 text-white border border-gray-700"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm password"
            className="p-3 rounded-lg bg-gray-900 text-white border border-gray-700"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <Button type="submit" disabled={isPending}>
            {isPending ? "Processing..." : "Reset Password"}
          </Button>
        </form>
      </div>
    </div>
  );
}
