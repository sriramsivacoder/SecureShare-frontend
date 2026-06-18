import { Link, useLocation } from "react-router-dom";

const breadcrumbs = {
  "/dashboard": "Dashboard",
  "/upload": "Upload File",
  "/files": "My Files",
  "/shares": "Shared Links",
  "/profile": "Profile",
  "/settings": "Settings"
};

export default function Topbar() {
  const { pathname } = useLocation();
  const label = breadcrumbs[pathname] || "SecureShare";

  return (
    <header className="h-14 flex items-center px-6 border-b border-surface-700 bg-surface-800/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="flex items-center gap-2 text-sm">
        <Link to="/dashboard" className="text-slate-500 hover:text-slate-300 transition-colors">
          Home
        </Link>
        {label !== "Dashboard" && (
          <>
            <span className="text-slate-600">/</span>
            <span className="text-slate-200 font-medium">{label}</span>
          </>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-slow"></span>
          <span className="text-xs text-emerald-400 font-medium">Encrypted</span>
        </div>
      </div>
    </header>
  );
}
