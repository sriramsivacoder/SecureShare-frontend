import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { getShareInfo, verifySharePassword, downloadSharedFile } from "../api/shares";
import { formatBytes, formatDateTime, downloadBlob } from "../utils/formatters";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Spinner from "../components/ui/Spinner";

export default function ShareDownloadPage() {
  const { token } = useParams();
  const [info, setInfo] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | locked | ready | downloading | error
  const [errorMsg, setErrorMsg] = useState("");
  const [accessToken, setAccessToken] = useState(null);

  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm();

  useEffect(() => {
    console.log("[ShareDownloadPage] Loading share info for token:", token);
    getShareInfo(token)
      .then(({ data }) => {
        console.log("[ShareDownloadPage] Share info received:", data);
        setInfo(data);
        setStatus(data.requiresPassword ? "locked" : "ready");
        if (!data.requiresPassword) {
          // Get access token for passwordless download
          console.log("[ShareDownloadPage] Share is passwordless, requesting access token");
          verifySharePassword(token, "")
            .then(({ data: d }) => {
              console.log("[ShareDownloadPage] Access token received:", d.accessToken);
              setAccessToken(d.accessToken);
            })
            .catch((err) => {
              console.error("[ShareDownloadPage] Failed to get access token for passwordless share:", err.response?.data);
            });
        }
      })
      .catch((err) => {
        console.error("[ShareDownloadPage] Failed to load share info:", err.response?.data);
        setErrorMsg(err.response?.data?.message || "Share link not found or has expired.");
        setStatus("error");
      });
  }, [token]);

  async function onPasswordSubmit({ password }) {
    try {
      console.log("[ShareDownloadPage] Verifying password");
      const { data } = await verifySharePassword(token, password);
      console.log("[ShareDownloadPage] Password verified, access token received:", data.accessToken);
      setAccessToken(data.accessToken);
      setStatus("ready");
    } catch (err) {
      console.error("[ShareDownloadPage] Password verification failed:", err.response?.data);
      setError("password", { message: "Incorrect password. Try again." });
    }
  }

  async function handleDownload() {
    console.log("[ShareDownloadPage] Download button clicked");
    console.log("[ShareDownloadPage] Access token available:", !!accessToken);
    console.log("[ShareDownloadPage] Access token value:", accessToken);
    if (!accessToken) {
      console.error("[ShareDownloadPage] Cannot download: access token is null");
      return;
    }
    setStatus("downloading");
    try {
      console.log("[ShareDownloadPage] Starting download request for token:", token);
      const { data: blob } = await downloadSharedFile(token, accessToken);
      console.log("[ShareDownloadPage] Blob received, size:", blob.size, "type:", blob.type);
      downloadBlob(blob, info.fileName);
      toast.success("Download started!");
      setStatus("ready");
    } catch (err) {
      console.error("[ShareDownloadPage] Download failed:", err);
      console.error("[ShareDownloadPage] Error response:", err.response?.data);
      console.error("[ShareDownloadPage] Error status:", err.response?.status);
      toast.error("Download failed. The link may have expired.");
      setStatus("ready");
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Brand */}
      <div className="mb-8 flex flex-col items-center gap-2">
        <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center glow-brand">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <span className="font-bold text-white text-lg">SecureShare</span>
      </div>

      <div className="w-full max-w-md glass-card p-8 animate-slide-up">
        {status === "loading" && (
          <div className="flex flex-col items-center gap-4 py-6">
            <Spinner size="lg" />
            <p className="text-slate-400 text-sm">Validating share link…</p>
          </div>
        )}

        {status === "error" && (
          <div className="text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-red-500/15 border border-red-500/30 flex items-center justify-center mx-auto">
              <svg className="w-7 h-7 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <p className="text-white font-semibold">Link Unavailable</p>
            <p className="text-slate-400 text-sm">{errorMsg}</p>
          </div>
        )}

        {(status === "locked") && (
          <div className="space-y-5">
            {/* File info */}
            <FileInfoCard info={info} />

            <div className="border-t border-surface-700 pt-5">
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <p className="text-sm font-medium text-slate-200">Password Required</p>
              </div>
              <form onSubmit={handleSubmit(onPasswordSubmit)} className="space-y-3">
                <Input
                  id="share-password"
                  label="Enter password"
                  type="password"
                  placeholder="••••••••"
                  autoFocus
                  error={errors.password?.message}
                  {...register("password", { required: "Password is required" })}
                />
                <Button type="submit" loading={isSubmitting} className="w-full">Unlock</Button>
              </form>
            </div>
          </div>
        )}

        {(status === "ready" || status === "downloading") && info && (
          <div className="space-y-5">
            <FileInfoCard info={info} />
            <Button
              onClick={handleDownload}
              loading={status === "downloading"}
              className="w-full"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              {status === "downloading" ? "Decrypting & downloading…" : "Download File"}
            </Button>
            <p className="text-xs text-center text-slate-600">
              File is decrypted locally after download · AES-256-GCM
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function FileInfoCard({ info }) {
  if (!info) return null;
  return (
    <div className="rounded-xl bg-surface-700/60 border border-surface-600 p-4 space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-brand-600/20 border border-brand-600/30 flex items-center justify-center shrink-0">
          <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-white text-sm truncate">{info.fileName}</p>
          <p className="text-xs text-slate-500">{formatBytes(info.size)}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs text-slate-500">
        {info.downloadCount !== undefined && (
          <span>Downloads: <span className="text-slate-300">{info.downloadCount}{info.maxDownloads ? ` / ${info.maxDownloads}` : ""}</span></span>
        )}
        {info.expiresAt && (
          <span>Expires: <span className="text-slate-300">{formatDateTime(info.expiresAt)}</span></span>
        )}
      </div>
    </div>
  );
}
