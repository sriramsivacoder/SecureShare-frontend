import { useShares, useRevokeShare } from "../hooks/useShares";
import ShareTable from "../components/dashboard/ShareTable";
import Spinner from "../components/ui/Spinner";

export default function SharesPage() {
  const { data: shares, isLoading, error } = useShares();
  const { mutateAsync: revokeShare } = useRevokeShare();

  const active = shares?.filter((s) => !s.revokedAt).length ?? 0;
  const revoked = shares?.filter((s) => s.revokedAt).length ?? 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Shared Links</h1>
        <p className="text-slate-400 text-sm mt-1">
          {active} active · {revoked} revoked
        </p>
      </div>

      <div className="glass-card p-0 overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center py-16"><Spinner size="lg" /></div>
        ) : error ? (
          <div className="text-center py-16 text-red-400">Failed to load shares</div>
        ) : (
          <ShareTable shares={shares} onRevoke={(id) => revokeShare(id)} />
        )}
      </div>
    </div>
  );
}
