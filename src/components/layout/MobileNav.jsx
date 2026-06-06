import { NavLink } from "react-router-dom";
import { LayoutDashboard, FileSearch, Users, BarChart3, Settings } from "lucide-react";

const navItems = [
  { to: "/app", label: "Home", icon: LayoutDashboard, end: true },
  { to: "/app/screening", label: "Screen", icon: FileSearch },
  { to: "/app/candidates", label: "Candidates", icon: Users },
  { to: "/app/reports", label: "Reports", icon: BarChart3 },
  { to: "/app/settings", label: "Settings", icon: Settings },
];

export default function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 glass-strong border-t border-white/10 safe-area-pb">
      <div className="flex items-center justify-around px-1 py-2">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl min-w-[56px] transition-all duration-200 ${
                isActive ? "text-cyan-400" : "text-slate-500"
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
