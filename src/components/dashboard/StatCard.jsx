export default function StatCard({ label, value, icon, color = "brand", sublabel }) {
  const colors = {
    brand: "from-brand-600/20 to-brand-500/10 border-brand-600/20 text-brand-400",
    emerald: "from-emerald-600/20 to-emerald-500/10 border-emerald-600/20 text-emerald-400",
    amber: "from-amber-600/20 to-amber-500/10 border-amber-600/20 text-amber-400",
    blue: "from-blue-600/20 to-blue-500/10 border-blue-600/20 text-blue-400"
  };

  return (
    <div className="stat-card">
      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colors[color]} border flex items-center justify-center mb-3`}>
        <span className="text-lg">{icon}</span>
      </div>
      <p className="text-2xl font-bold text-white">{value ?? "—"}</p>
      <p className="text-sm text-slate-400">{label}</p>
      {sublabel && <p className="text-xs text-slate-600 mt-0.5">{sublabel}</p>}
    </div>
  );
}
