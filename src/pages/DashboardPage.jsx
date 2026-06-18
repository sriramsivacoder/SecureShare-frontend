import { Link } from "react-router-dom";
import { useFileStats } from "../hooks/useFiles";
import { useShares } from "../hooks/useShares";
import StatCard from "../components/dashboard/StatCard";
import { formatBytes } from "../utils/formatters";
import Spinner from "../components/ui/Spinner";
import { useAuth } from "../hooks/useAuth";

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: stats, isLoading: statsLoading } = useFileStats();
  const { data: shares, isLoading: sharesLoading } = useShares();

  const activeShares = shares?.filter((s) => !s.revokedAt && (!s.expiresAt || new Date(s.expiresAt) > new Date())).length ?? 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          Welcome back, <span className="text-gradient">{user?.name?.split(" ")[0] || "there"}</span> 👋
        </h1>
        <p className="text-slate-400 mt-1 text-sm">Here's an overview of your encrypted file vault.</p>
      </div>

      {/* Stats */}
      {statsLoading ? (
        <div className="flex justify-center py-8"><Spinner size="lg" /></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Files"
            value={stats?.totalFiles ?? 0}
            icon="📁"
            color="brand"
          />
          <StatCard
            label="Active Shares"
            value={activeShares}
            icon="🔗"
            color="blue"
          />
          <StatCard
            label="Total Downloads"
            value={stats?.totalDownloads ?? 0}
            icon="⬇"
            color="emerald"
          />
          <StatCard
            label="Storage Used"
            value={formatBytes(stats?.storageUsed ?? 0)}
            icon="💾"
            color="amber"
            sublabel="of 100 MB limit per file"
          />
        </div>
      )}

      {/* Quick Actions */}
      <div className="glass-card p-6">
        <h2 className="text-base font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link to="/upload"
            className="flex flex-col items-center gap-3 p-5 rounded-xl bg-surface-700/50 border border-surface-600 hover:border-brand-500/50 hover:bg-brand-500/5 transition-all group">
            <div className="w-10 h-10 rounded-xl bg-brand-600/20 border border-brand-600/30 flex items-center justify-center group-hover:bg-brand-600/30 transition-colors">
              <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <span className="text-sm font-medium text-slate-300 group-hover:text-white">Upload File</span>
          </Link>

          <Link to="/files"
            className="flex flex-col items-center gap-3 p-5 rounded-xl bg-surface-700/50 border border-surface-600 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-600/30 flex items-center justify-center group-hover:bg-blue-600/30 transition-colors">
              <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-sm font-medium text-slate-300 group-hover:text-white">Browse Files</span>
          </Link>

          <Link to="/shares"
            className="flex flex-col items-center gap-3 p-5 rounded-xl bg-surface-700/50 border border-surface-600 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-600/30 flex items-center justify-center group-hover:bg-emerald-600/30 transition-colors">
              <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </div>
            <span className="text-sm font-medium text-slate-300 group-hover:text-white">Manage Shares</span>
          </Link>
        </div>
      </div>

      {/* Security info */}
      <div className="glass-card p-6 border-brand-600/20">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-brand-600/20 border border-brand-600/30 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-white text-sm">End-to-end encryption</p>
            <p className="text-slate-400 text-sm mt-0.5 leading-relaxed">
              Every file is encrypted with AES-256-GCM before upload using a unique key.
              File keys are envelope-encrypted with your master key and never stored in plaintext.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
