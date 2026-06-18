import { formatDate, formatDateTime, getShareStatusBadge } from "../../utils/formatters";
import Button from "../ui/Button";
import Spinner from "../ui/Spinner";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ShareTable({ shares, onRevoke }) {
  const [revokingId, setRevokingId] = useState(null);

  async function handleRevoke(share) {
    if (!window.confirm("Revoke this share link? Anyone with the link will lose access.")) return;
    setRevokingId(share._id);
    try {
      await onRevoke(share._id);
    } finally {
      setRevokingId(null);
    }
  }

  function copyLink(token) {
    const url = `${window.location.origin}/share/${token}`;
    navigator.clipboard.writeText(url).then(() => {
      toast.success("Link copied!");
    });
  }

  if (!shares?.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
        <div className="w-16 h-16 rounded-2xl bg-surface-700/50 flex items-center justify-center">
          <svg className="w-8 h-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
        </div>
        <p className="text-slate-400 font-medium">No share links yet</p>
        <p className="text-sm text-slate-600">Share a file from the Files page</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="data-table">
        <thead>
          <tr>
            <th>File</th>
            <th>Status</th>
            <th>Downloads</th>
            <th>Expires</th>
            <th>Created</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {shares.map((share) => {
            const { label, cls } = getShareStatusBadge(share);
            const token = share.tokenHash ? undefined : share.token; // token won't be stored
            return (
              <tr key={share._id}>
                <td>
                  <div className="font-medium text-white truncate max-w-[180px]">
                    {share.fileId?.fileName || "Unknown file"}
                  </div>
                  <div className="text-xs text-slate-500">{share.fileId?.mimeType}</div>
                </td>
                <td><span className={cls}>{label}</span></td>
                <td>
                  <span className="font-medium text-slate-200">{share.downloadCount}</span>
                  {share.maxDownloads && (
                    <span className="text-slate-500 text-xs"> / {share.maxDownloads}</span>
                  )}
                </td>
                <td className="text-slate-400 text-xs">
                  {share.expiresAt ? formatDateTime(share.expiresAt) : <span className="text-slate-600">Never</span>}
                </td>
                <td className="text-slate-400 text-xs">{formatDate(share.createdAt)}</td>
                <td>
                  <div className="flex items-center justify-end gap-1.5">
                    {share.passwordHash && (
                      <span title="Password protected" className="text-amber-400">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </span>
                    )}
                    {!share.revokedAt && (
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleRevoke(share)}
                        disabled={revokingId === share._id}
                        title="Revoke share"
                      >
                        {revokingId === share._id ? <Spinner size="sm" /> : "Revoke"}
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
