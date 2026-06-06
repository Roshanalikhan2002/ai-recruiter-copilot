import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Play,
  FileSearch,
  BarChart3,
  MessageSquare,
  Shield,
  Sparkles,
} from "lucide-react";
import Button from "../ui/Button";
import { trustBadges } from "../../data/mockCandidates";
import { useScreening } from "../../context/ScreeningContext";
import { useToast } from "../../context/ToastContext";

const iconMap = {
  FileSearch,
  BarChart3,
  MessageSquare,
  Shield,
};

export default function Hero() {
  const navigate = useNavigate();
  const { loadDemoData } = useScreening();
  const { addToast } = useToast();

  const handleViewDemo = () => {
    loadDemoData();
    addToast("Demo data loaded successfully.", "success");
    navigate("/app/candidates");
  };

  return (
    <section className="relative min-h-dvh flex items-center pt-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-600/20 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/15 rounded-full blur-[100px] animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[80px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 w-full">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-cyan-400 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            AI-Powered Hiring Intelligence
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 animate-slide-up">
            AI Recruiter{" "}
            <span className="gradient-text">Copilot</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up light:text-slate-600" style={{ animationDelay: "0.1s" }}>
            Resume screening, candidate ranking, and interview preparation powered by AI.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link to="/app/screening">
              <Button size="lg" icon={ArrowRight} className="w-full sm:w-auto min-w-[200px]">
                Start Screening
              </Button>
            </Link>
            <Button size="lg" variant="secondary" icon={Play} className="w-full sm:w-auto min-w-[200px]" onClick={handleViewDemo}>
              View Demo
            </Button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: "0.3s" }}>
            {trustBadges.map(({ label, icon }) => {
              const Icon = iconMap[icon];
              return (
                <div
                  key={label}
                  className="glass rounded-xl px-4 py-3 flex items-center gap-2.5 hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Icon className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-slate-300 light:text-slate-600">{label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Preview card */}
        <div className="mt-16 md:mt-24 max-w-4xl mx-auto animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <div className="glass-strong rounded-2xl p-1 gradient-border">
            <div className="rounded-xl overflow-hidden bg-navy-900/80 light:bg-white">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                </div>
                <span className="text-xs text-slate-500 ml-2">Candidate Ranking — Live Preview</span>
              </div>
              <div className="p-4 sm:p-6 grid gap-3">
                {[
                  { name: "Sarah Chen", score: 94, badge: "Strong Fit" },
                  { name: "Elena Rodriguez", score: 91, badge: "Strong Fit" },
                  { name: "Marcus Johnson", score: 87, badge: "Good Fit" },
                ].map((c) => (
                  <div key={c.name} className="glass rounded-xl p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-linear-to-br from-electric-500 to-purple-500 flex items-center justify-center text-sm font-bold">
                        {c.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{c.name}</p>
                        <p className="text-xs text-slate-500">{c.badge}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-emerald-400">{c.score}%</p>
                      <p className="text-xs text-slate-500">Match</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
