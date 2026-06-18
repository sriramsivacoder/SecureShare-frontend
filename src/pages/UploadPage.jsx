import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UploadZone from "../components/dashboard/UploadZone";
import { useUploadFile } from "../hooks/useFiles";

export default function UploadPage() {
  const navigate = useNavigate();
  const { mutateAsync: upload, isPending } = useUploadFile();
  const [progress, setProgress] = useState(0);

  async function handleUpload(file) {
    setProgress(0);
    try {
      await upload({ file, onProgress: setProgress });
      setTimeout(() => navigate("/files"), 800);
    } catch (_) {
      setProgress(0);
    }
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Upload File</h1>
        <p className="text-slate-400 mt-1 text-sm">
          Files are encrypted with AES-256-GCM before being stored.
        </p>
      </div>

      <div className="glass-card p-6">
        <UploadZone onUpload={handleUpload} uploading={isPending} progress={progress} />
      </div>

      <div className="glass-card p-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Allowed File Types</p>
        <div className="flex flex-wrap gap-2">
          {["PDF", "DOCX", "XLSX", "PPTX", "ZIP", "PNG", "JPG", "JPEG", "TXT"].map((t) => (
            <span key={t} className="badge-gray">{t}</span>
          ))}
        </div>
        <p className="text-xs text-slate-600 mt-3">Maximum size: 100 MB</p>
      </div>
    </div>
  );
}
