import { Link } from "react-router-dom";
import { Moon, Sun, Sparkles } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import Button from "../ui/Button";

export default function Navbar({ showCTA = true }) {
  const { toggleTheme, isDark } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 glass-strong border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-linear-to-br from-electric-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-electric-500/20 group-hover:shadow-electric-500/40 transition-shadow">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-base sm:text-lg">
            AI Recruiter <span className="gradient-text">Copilot</span>
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl glass hover:bg-white/10 transition-all duration-200"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>
          {showCTA && (
            <Link to="/app/screening" className="hidden sm:block">
              <Button size="sm">Start Screening</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
