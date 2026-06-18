import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import AuthLayout from "../layouts/AuthLayout";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { forgotPassword } from "../api/auth";
import { getErrorMessage } from "../utils/errorHelpers";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  async function onSubmit({ email }) {
    try {
      await forgotPassword(email);
      setSent(true);
    } catch (err) {
      // Always show success to prevent user enumeration
      setSent(true);
    }
  }

  if (sent) {
    return (
      <AuthLayout title="Check your email" subtitle="We sent a reset link if that address is registered">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            If an account exists for that email, you'll receive a password reset link within a few minutes.
          </p>
          <Link to="/login" className="btn-primary w-full flex items-center justify-center">
            Back to Login
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Forgot password?" subtitle="Enter your email to receive a reset link">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          id="forgot-email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" }
          })}
        />
        <Button type="submit" loading={isSubmitting} className="w-full">Send Reset Link</Button>
      </form>
      <p className="text-center text-sm text-slate-500 mt-5">
        <Link to="/login" className="text-brand-400 hover:text-brand-300 font-medium">Back to Login</Link>
      </p>
    </AuthLayout>
  );
}
