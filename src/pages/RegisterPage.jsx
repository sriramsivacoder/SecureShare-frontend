import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthLayout from "../layouts/AuthLayout";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../utils/errorHelpers";

const PASSWORD_RULES = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{10,}$/;

export default function RegisterPage() {
  const { register: apiRegister } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const password = watch("password");

  async function onSubmit(values) {
    try {
      await apiRegister({ name: values.name, email: values.email, password: values.password });
      toast.success("Account created successfully! You can now log in.");
      navigate("/login");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  return (
    <AuthLayout title="Create account" subtitle="Start sharing files securely">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          id="reg-name"
          label="Full Name"
          type="text"
          placeholder="Jane Doe"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name", {
            required: "Name is required",
            minLength: { value: 2, message: "At least 2 characters" },
            maxLength: { value: 80, message: "Max 80 characters" }
          })}
        />
        <Input
          id="reg-email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email address" }
          })}
        />
        <Input
          id="reg-password"
          label="Password"
          type="password"
          placeholder="••••••••••"
          autoComplete="new-password"
          error={errors.password?.message}
          hint="Min 10 chars, with uppercase, lowercase, and a digit"
          {...register("password", {
            required: "Password is required",
            validate: (v) => PASSWORD_RULES.test(v) || "Password must be ≥10 chars with uppercase, lowercase, and digit"
          })}
        />
        <Input
          id="reg-confirm"
          label="Confirm Password"
          type="password"
          placeholder="••••••••••"
          autoComplete="new-password"
          error={errors.confirm?.message}
          {...register("confirm", {
            required: "Please confirm your password",
            validate: (v) => v === password || "Passwords do not match"
          })}
        />

        <Button type="submit" loading={isSubmitting} className="w-full">
          Create Account
        </Button>
      </form>

      <p className="text-center text-sm text-slate-500 mt-5">
        Already have an account?{" "}
        <Link to="/login" className="text-brand-400 hover:text-brand-300 font-medium transition-colors">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
