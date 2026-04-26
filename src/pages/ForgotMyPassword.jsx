import { useState } from "react";
import Button from "../components/Button";
import { useForgotPassword } from "@/features/auth/hooks/useForgotPassword";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const { mutate, isPending, isSuccess, isError } = useForgotPassword();

  const handleSubmit = async (e) => {
    e.preventDefault();
    mutate(email);
  };

  return (
    <div className="flex items-center justify-center px-4">
      <div className="w-full max-w-md p-6 bg-gray-800 rounded-xl shadow-lg border border-gray-700">
        <h1 className="text-2xl font-semibold text-white mb-4 text-center">
          Forgot My Password
        </h1>

        <p className="text-sm text-white/60 mb-6 text-center">
          Enter your email to receive a password reset link.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="text-white/70 text-sm font-medium">Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-3 rounded-lg border border-gray-600 bg-gray-900 text-white"
            placeholder="you@example.com"
          />

          {isSuccess && (
            <p className="text-green-400 text-sm">
              If this email exists, a reset link has been sent.
            </p>
          )}

          {isError && (
            <p className="text-red-400 text-sm">
              Failed to send reset link. Try again.
            </p>
          )}

          <Button type="submit" disabled={isPending}>
            {isPending ? "Sending..." : "Send Reset Link"}
          </Button>
        </form>
      </div>
    </div>
  );
}
