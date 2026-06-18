import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import Input from "../ui/Input";
import { useCreateShare } from "../../hooks/useShares";

export default function ShareModal({ file, onClose }) {
  const { mutateAsync: createShare, isPending } = useCreateShare();
  const [shareResult, setShareResult] = useState(null);

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { password: "", expiresAt: "", maxDownloads: "" }
  });

  async function onSubmit(values) {
    const payload = {
      fileId: file._id,
      password: values.password || null,
      expiresAt: values.expiresAt ? new Date(values.expiresAt).toISOString() : null,
      maxDownloads: values.maxDownloads ? parseInt(values.maxDownloads, 10) : null
    };

    try {
      const { data } = await createShare(payload);
      setShareResult(data);
    } catch (_) {
      // error toast handled in hook
    }
  }

  function copyLink() {
    if (!shareResult?.url) return;
    navigator.clipboard.writeText(shareResult.url);
    toast.success("Link copied to clipboard!");
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <Modal isOpen title={`Share "${file.fileName}"`} onClose={onClose}>
      {!shareResult ? (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Password Protection (optional)"
            type="password"
            placeholder="Leave blank for no password"
            {...register("password")}
            error={errors.password?.message}
          />
          <Input
            label="Expiration Date (optional)"
            type="date"
            min={today}
            {...register("expiresAt")}
            error={errors.expiresAt?.message}
          />
          <Input
            label="Download Limit (optional)"
            type="number"
            placeholder="e.g. 10"
            min={1}
            max={100000}
            {...register("maxDownloads")}
            error={errors.maxDownloads?.message}
            hint="Max number of times the file can be downloaded"
          />

          <div className="pt-2 flex gap-2">
            <Button type="submit" loading={isPending} className="flex-1">
              Generate Link
            </Button>
            <Button variant="ghost" type="button" onClick={onClose}>Cancel</Button>
          </div>
        </form>
      ) : (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center gap-2 p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
            <svg className="w-5 h-5 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-emerald-300 font-medium">Share link created!</p>
          </div>

          <div className="p-3 bg-surface-700 rounded-xl border border-surface-600">
            <p className="text-xs text-slate-500 mb-1">Share URL</p>
            <p className="text-sm text-slate-200 font-mono break-all">{shareResult.url}</p>
          </div>

          <div className="flex gap-2">
            <Button onClick={copyLink} className="flex-1">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy Link
            </Button>
            <Button variant="ghost" onClick={onClose}>Done</Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
