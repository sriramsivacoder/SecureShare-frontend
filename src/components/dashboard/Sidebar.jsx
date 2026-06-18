import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const navItems = [
  { to: "/dashboard", icon: "⊞", label: "Dashboard", end: true },
  { to: "/upload", icon: "↑", label: "Upload" },
  { to: "/files", icon: "□", label: "My Files" },
  { to: "/shares", icon: "⊕", label: "Shared Links" },
  { to: "/profile", icon: "◯", label: "Profile" },
  { to: "/settings", icon: "⚙", label: "Settings" }
];

export default function Sidebar() {
  const { logout, user } = useAuth();

  return (
    <aside className="fixed inset-y-0 left-0 w-64 flex flex-col bg-surface-800/80 border-r border-surface-700 backdrop-blur-md z-20">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-surface-700">
        <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center glow-brand">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <div>
          <p className="font-bold text-white text-sm">SecureShare</p>
          <p className="text-xs text-slate-500">AES-256-GCM</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
          >
            <span className="text-base w-5 text-center leading-none">{icon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User footer */}
      <div className="px-3 py-4 border-t border-surface-700">
        <div className="flex items-center gap-3 px-3 py-2 mb-1">
          <div className="w-8 h-8 rounded-full bg-brand-700 flex items-center justify-center text-sm font-bold text-white shrink-0">
            {user?.name?.[0]?.toUpperCase() || "U"}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.name || "User"}</p>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="nav-link w-full text-red-400 hover:text-red-300 hover:bg-red-500/10 mt-1"
        >
          <span className="text-base w-5 text-center">⏻</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
