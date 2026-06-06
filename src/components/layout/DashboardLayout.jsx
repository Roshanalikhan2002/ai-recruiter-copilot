import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";
import AppFooter from "./AppFooter";
import DemoFallbackBadge from "../ui/DemoFallbackBadge";
import { Moon, Sun, Bell } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useScreening } from "../../context/ScreeningContext";

export default function DashboardLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { toggleTheme, isDark } = useTheme();
  const { isDemoMode } = useScreening();

  return (
    <div className="min-h-dvh flex flex-col bg-navy-950 light:bg-slate-50">
      <div className="flex flex-1 min-h-0">
        <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((c) => !c)} />

        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-30 glass-strong border-b border-white/10 px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0 md:hidden">
              <h1 className="font-semibold text-sm gradient-text truncate">AI Recruiter Copilot</h1>
              {isDemoMode && <DemoFallbackBadge />}
            </div>
            <div className="hidden md:flex items-center gap-2 flex-1 min-w-0">
              {isDemoMode && <DemoFallbackBadge />}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button className="p-2 rounded-xl hover:bg-white/5 transition-colors relative" aria-label="Notifications">
                <Bell className="w-5 h-5 text-slate-400" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyan-400 rounded-full" />
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl hover:bg-white/5 transition-colors"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
              </button>
              <div className="w-8 h-8 rounded-full bg-linear-to-br from-purple-500 to-electric-500 flex items-center justify-center text-xs font-bold text-white">
                HR
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-4 sm:p-6 pb-24 md:pb-6 scrollbar-thin">
            <Outlet />
          </main>
        </div>

        <MobileNav />
      </div>
      <AppFooter className="hidden md:block" />
    </div>
  );
}
