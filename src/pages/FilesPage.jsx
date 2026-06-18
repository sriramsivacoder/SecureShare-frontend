import { useState } from "react";
import { Link } from "react-router-dom";
import { useFiles, useDeleteFile } from "../hooks/useFiles";
import { downloadFile } from "../api/files";
import { downloadBlob } from "../utils/formatters";
import FileTable from "../components/dashboard/FileTable";
import ShareModal from "../components/dashboard/ShareModal";
import Button from "../components/ui/Button";
import Spinner from "../components/ui/Spinner";
import toast from "react-hot-toast";

export default function FilesPage() {
  const { data: files, isLoading, error } = useFiles();
  const { mutateAsync: deleteFile } = useDeleteFile();
  const [sharingFile, setSharingFile] = useState(null);

  async function handleDownload(file) {
    try {
      const { data: blob } = await downloadFile(file._id);
      downloadBlob(blob, file.fileName);
    } catch {
      toast.error("Download failed");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">My Files</h1>
          <p className="text-slate-400 text-sm mt-1">
            {files?.length ?? 0} encrypted file{files?.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link to="/upload">
          <Button>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Upload File
          </Button>
        </Link>
      </div>

      <div className="glass-card p-0 overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center py-16"><Spinner size="lg" /></div>
        ) : error ? (
          <div className="text-center py-16 text-red-400">Failed to load files</div>
        ) : (
          <FileTable
            files={files}
            onShare={(file) => setSharingFile(file)}
            onDelete={(id) => deleteFile(id)}
            onDownload={handleDownload}
          />
        )}
      </div>

      {sharingFile && (
        <ShareModal file={sharingFile} onClose={() => setSharingFile(null)} />
      )}
    </div>
  );
}
