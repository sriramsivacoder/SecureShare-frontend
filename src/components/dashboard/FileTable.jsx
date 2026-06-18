import { useState } from "react";
import { formatBytes, formatDate } from "../../utils/formatters";
import Button from "../ui/Button";
import Spinner from "../ui/Spinner";

export default function FileTable({ files, onShare, onDelete, onDownload }) {
  const [deletingId, setDeletingId] = useState(null);

  async function handleDelete(file) {
    if (!window.confirm(`Delete "${file.fileName}"? This will also revoke all share links.`)) return;
    setDeletingId(file._id);
    try {
      await onDelete(file._id);
    } finally {
      setDeletingId(null);
    }
  }

  if (!files?.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
        <div className="w-16 h-16 rounded-2xl bg-surface-700/50 flex items-center justify-center">
          <svg className="w-8 h-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>
        <p className="text-slate-400 font-medium">No files yet</p>
        <p className="text-sm text-slate-600">Upload a file to get started</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Size</th>
            <th>Uploaded</th>
            <th>Downloads</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {files.map((file) => (
            <tr key={file._id}>
              <td>
                <div className="flex items-center gap-2.5">
                  <FileIcon mimeType={file.mimeType} />
                  <span className="font-medium text-white truncate max-w-xs">{file.fileName}</span>
                </div>
              </td>
              <td className="text-slate-400">{formatBytes(file.size)}</td>
              <td className="text-slate-400">{formatDate(file.uploadDate || file.createdAt)}</td>
              <td>
                <span className="font-medium text-slate-200">{file.downloadCount || 0}</span>
              </td>
              <td>
                <div className="flex items-center justify-end gap-1.5">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDownload(file)}
                    title="Download"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onShare(file)}
                    title="Share"
                    className="text-brand-400 hover:text-brand-300"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(file)}
                    disabled={deletingId === file._id}
                    title="Delete"
                  >
                    {deletingId === file._id ? (
                      <Spinner size="sm" />
                    ) : (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    )}
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FileIcon({ mimeType }) {
  const icons = {
    "application/pdf": { label: "PDF", color: "text-red-400 bg-red-400/10" },
    "image/png": { label: "IMG", color: "text-purple-400 bg-purple-400/10" },
    "image/jpeg": { label: "IMG", color: "text-purple-400 bg-purple-400/10" },
    "application/zip": { label: "ZIP", color: "text-amber-400 bg-amber-400/10" },
    "text/plain": { label: "TXT", color: "text-slate-400 bg-slate-400/10" }
  };
  const icon = icons[mimeType] || { label: "FILE", color: "text-brand-400 bg-brand-400/10" };
  return (
    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${icon.color}`}>
      {icon.label}
    </span>
  );
}
