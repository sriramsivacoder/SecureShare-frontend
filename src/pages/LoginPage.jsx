import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthLayout from "../layouts/AuthLayout";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../utils/errorHelpers";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm();

  async function onSubmit(values) {
    try {
      await login(values);
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (err) {
      const msg = getErrorMessage(err);
      if (msg.toLowerCase().includes("credentials")) {
        setError("email", { message: "Invalid email or password" });
        setError("password", { message: " " });
      } else {
        toast.error(msg);
      }
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your account">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          id="login-email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email", { required: "Email is required" })}
        />
        <Input
          id="login-password"
          label="Password"
          type="password"
          placeholder="••••••••••"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password", { required: "Password is required" })}
        />

        <Button type="submit" loading={isSubmitting} className="w-full">
          Sign In
        </Button>
      </form>

      <p className="text-center text-sm text-slate-500 mt-5">
        Don't have an account?{" "}
        <Link to="/register" className="text-brand-400 hover:text-brand-300 font-medium transition-colors">
          Create one
        </Link>
      </p>
    </AuthLayout>
  );
}
