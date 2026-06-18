/**
 * Format a byte count into human-readable size.
 * @param {number} bytes
 * @param {number} [decimals=2]
 */
export function formatBytes(bytes, decimals = 2) {
  if (!bytes || bytes === 0) return "0 B";
  const k = 1024;
  const dm = Math.max(0, decimals);
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

/**
 * Format an ISO date string to a relative or absolute date.
 * @param {string|Date} date
 */
export function formatDate(date) {
  if (!date) return "—";
  const d = new Date(date);
  const now = new Date();
  const diffMs = now - d;
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffDays < 1) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;

  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

/**
 * Format an ISO date to a full readable date-time.
 * @param {string|Date} date
 */
export function formatDateTime(date) {
  if (!date) return "—";
  return new Date(date).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

/**
 * Check if a date is in the past.
 * @param {string|Date} date
 */
export function isExpired(date) {
  if (!date) return false;
  return new Date(date) < new Date();
}

/**
 * Trigger a browser download from a Blob.
 * @param {Blob} blob
 * @param {string} filename
 */
export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }, 200);
}

/**
 * Get a color-coded badge class for share status.
 */
export function getShareStatusBadge(share) {
  if (share.revokedAt) return { label: "Revoked", cls: "badge-red" };
  if (share.expiresAt && isExpired(share.expiresAt)) return { label: "Expired", cls: "badge-gray" };
  if (share.maxDownloads && share.downloadCount >= share.maxDownloads) return { label: "Limit Reached", cls: "badge-amber" };
  return { label: "Active", cls: "badge-green" };
}
