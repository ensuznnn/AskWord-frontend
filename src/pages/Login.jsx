import { useNavigate, useLocation } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import Form from "@/components/form/Form";
import FormInput from "@/components/form/FormInput";
import Button from "@/components/Button";

import { login } from "@/features/auth/services/authService";
import { useZodForm } from "@/components/form/useZodForm";
import { loginSchema } from "@/features/validation/schema";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname ?? "/";

  const methods = useZodForm(loginSchema);

  const mutation = useMutation({
    mutationFn: (data) => login(data.email, data.password),

    onSuccess: () => {
      toast.success("Welcome back 🚀");
      navigate(from, { replace: true });
    },

    onError: (err) => {
      toast.error(err?.message || "Login failed");
    },
  });

  const handleSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <div className="flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-gray-800/70 border border-gray-700 rounded-2xl shadow-xl p-6 backdrop-blur">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-semibold text-white">Welcome back</h1>
          <p className="text-white/50 text-sm mt-1">
            Login to continue your journey
          </p>
        </div>

        <Form methods={methods} onSubmit={handleSubmit}>
          <div className="flex flex-col gap-4">
            <FormInput name="email" label="Email" type="email" />
            <FormInput name="password" label="Password" type="password" />

            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Loading..." : "LOGIN"}
            </Button>

            <button
              type="button"
              onClick={() => navigate("/forgot-password")}
              className="text-sm text-amber-400 hover:underline text-center"
            >
              Forgot your password?
            </button>

            <div className="flex items-center gap-3 my-2">
              <div className="h-px bg-white/10 flex-1" />
              <span className="text-white/30 text-xs">OR</span>
              <div className="h-px bg-white/10 flex-1" />
            </div>

            <p className="text-center text-white/50 text-sm">
              Don’t have an account?{" "}
              <span
                onClick={() => navigate("/register")}
                className="text-amber-400 cursor-pointer hover:underline"
              >
                Sign up
              </span>
            </p>
          </div>
        </Form>
      </div>
    </div>
  );
}
