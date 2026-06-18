import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { changePassword } from "../api/auth";
import { useAuth } from "../hooks/useAuth";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { getErrorMessage } from "../utils/errorHelpers";

const PASSWORD_RULES = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{10,}$/;

export default function SettingsPage() {
  const { logout } = useAuth();
  const {
    register, handleSubmit, reset, watch,
    formState: { errors, isSubmitting }
  } = useForm();
  const newPassword = watch("newPassword");

  async function onSubmit(values) {
    try {
      await changePassword({ currentPassword: values.currentPassword, newPassword: values.newPassword });
      toast.success("Password changed! Please sign in again.");
      reset();
      await logout();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  return (
    <div className="max-w-lg space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 text-sm mt-1">Manage your security settings</p>
      </div>

      {/* Change Password */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
          </svg>
          <h2 className="font-semibold text-white">Change Password</h2>
        </div>
        <p className="text-xs text-slate-500">Changing your password will sign you out of all devices.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            id="current-password"
            label="Current Password"
            type="password"
            placeholder="••••••••••"
            error={errors.currentPassword?.message}
            {...register("currentPassword", { required: "Current password is required" })}
          />
          <Input
            id="new-password"
            label="New Password"
            type="password"
            placeholder="••••••••••"
            hint="Min 10 chars, uppercase, lowercase, digit"
            error={errors.newPassword?.message}
            {...register("newPassword", {
              required: "New password is required",
              validate: (v) => PASSWORD_RULES.test(v) || "Must be ≥10 chars with uppercase, lowercase, and digit"
            })}
          />
          <Input
            id="confirm-new-password"
            label="Confirm New Password"
            type="password"
            placeholder="••••••••••"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword", {
              required: "Please confirm new password",
              validate: (v) => v === newPassword || "Passwords do not match"
            })}
          />
          <Button type="submit" loading={isSubmitting} variant="primary">
            Update Password
          </Button>
        </form>
      </div>

      {/* Danger Zone */}
      <div className="glass-card p-6 border-red-600/20 space-y-3">
        <h2 className="font-semibold text-red-400 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          Danger Zone
        </h2>
        <Button variant="danger" onClick={logout}>
          Sign Out All Devices
        </Button>
      </div>
    </div>
  );
}
