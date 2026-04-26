import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import Form from "@/components/form/Form";
import FormInput from "@/components/form/FormInput";
import Button from "@/components/Button";

import { register } from "@/features/auth/services/authService";
import { useZodForm } from "@/components/form/useZodForm";
import { registerSchema } from "@/features/validation/schema";

export default function Register() {
  const navigate = useNavigate();

  const methods = useZodForm(registerSchema);

  const mutation = useMutation({
    mutationFn: register,

    onSuccess: () => {
      toast.success("Account created 🚀");
      navigate("/login", { replace: true });
    },

    onError: (err) => {
      toast.error(err?.message || "Registration failed");
    },
  });

  const handleSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <div className="flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-gray-800/70 border border-gray-700 rounded-2xl shadow-xl p-6 backdrop-blur">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-semibold text-white">Create account</h1>
          <p className="text-white/50 text-sm mt-1">
            Join us and start learning words
          </p>
        </div>

        <Form methods={methods} onSubmit={handleSubmit}>
          <div className="flex flex-col gap-4">
            <FormInput name="userName" label="Name" />
            <FormInput name="email" label="Email" type="email" />
            <FormInput name="password" label="Password" type="password" />

            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Loading..." : "REGISTER"}
            </Button>

            <div className="flex items-center gap-3 my-2">
              <div className="h-px bg-white/10 flex-1" />
              <span className="text-white/30 text-xs">OR</span>
              <div className="h-px bg-white/10 flex-1" />
            </div>

            <p className="text-center text-white/50 text-sm">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/login")}
                className="text-amber-400 cursor-pointer hover:underline"
              >
                Login
              </span>
            </p>
          </div>
        </Form>
      </div>
    </div>
  );
}
