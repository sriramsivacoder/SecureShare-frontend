import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import AuthLayout from "../layouts/AuthLayout";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { resetPassword } from "../api/auth";
import { getErrorMessage } from "../utils/errorHelpers";

const PASSWORD_RULES = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{10,}$/;

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();
  const [done, setDone] = useState(false);
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const password = watch("password");

  async function onSubmit({ password: newPassword }) {
    try {
      await resetPassword({ token, password: newPassword });
      setDone(true);
    } catch (err) {
      toast.error(getErrorMessage(err, "Reset link is invalid or expired. Please request a new one."));
    }
  }

  if (!token) {
    return (
      <AuthLayout title="Invalid link">
        <p className="text-slate-400 text-sm text-center mb-4">This reset link is missing a token.</p>
        <Link to="/forgot-password" className="btn-primary w-full flex items-center justify-center">
          Request New Link
        </Link>
      </AuthLayout>
    );
  }

  if (done) {
    return (
      <AuthLayout title="Password reset!" subtitle="Your password has been changed successfully">
        <div className="space-y-4 text-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-slate-400 text-sm">All existing sessions have been revoked for security.</p>
          <Button onClick={() => navigate("/login")} className="w-full">Sign In</Button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Set new password">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          id="reset-password"
          label="New Password"
          type="password"
          placeholder="••••••••••"
          autoComplete="new-password"
          hint="Min 10 chars, with uppercase, lowercase, and a digit"
          error={errors.password?.message}
          {...register("password", {
            required: "Password is required",
            validate: (v) => PASSWORD_RULES.test(v) || "Password must be ≥10 chars with uppercase, lowercase, and digit"
          })}
        />
        <Input
          id="reset-confirm"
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
        <Button type="submit" loading={isSubmitting} className="w-full">Reset Password</Button>
      </form>
    </AuthLayout>
  );
}
