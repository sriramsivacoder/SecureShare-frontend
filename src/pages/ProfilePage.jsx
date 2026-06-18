import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useAuth } from "../hooks/useAuth";
import { updateProfile } from "../api/auth";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { getErrorMessage } from "../utils/errorHelpers";

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();

  const { register, handleSubmit, formState: { errors, isSubmitting, isDirty } } = useForm({
    defaultValues: { name: user?.name || "" }
  });

  async function onSubmit({ name }) {
    try {
      await updateProfile({ name });
      await refreshUser();
      toast.success("Profile updated!");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  return (
    <div className="max-w-lg space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Profile</h1>
        <p className="text-slate-400 text-sm mt-1">Manage your account details</p>
      </div>

      {/* Avatar */}
      <div className="glass-card p-6 flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-brand-700 flex items-center justify-center text-2xl font-bold text-white shrink-0">
          {user?.name?.[0]?.toUpperCase() || "U"}
        </div>
        <div>
          <p className="font-semibold text-white">{user?.name}</p>
          <p className="text-sm text-slate-400">{user?.email}</p>
        </div>
      </div>

      {/* Edit form */}
      <div className="glass-card p-6 space-y-4">
        <h2 className="font-semibold text-white">Update Name</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            id="profile-name"
            label="Full Name"
            type="text"
            error={errors.name?.message}
            {...register("name", {
              required: "Name is required",
              minLength: { value: 2, message: "At least 2 characters" },
              maxLength: { value: 80, message: "Max 80 characters" }
            })}
          />
          <Input
            id="profile-email"
            label="Email"
            type="email"
            value={user?.email || ""}
            readOnly
            className="opacity-60 cursor-not-allowed"
          />
          <Button type="submit" loading={isSubmitting} disabled={!isDirty}>
            Save Changes
          </Button>
        </form>
      </div>
    </div>
  );
}
