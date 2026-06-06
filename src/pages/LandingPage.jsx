import Navbar from "../components/layout/Navbar";
import Hero from "../components/landing/Hero";

export default function LandingPage() {
  return (
    <div className="min-h-dvh bg-navy-950 light:bg-slate-50 flex flex-col">
      <Navbar />
      <Hero />

      <footer className="border-t border-white/10 py-8 px-4 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-3 text-center">
          <p className="text-sm font-semibold gradient-text">AI Recruiter Copilot</p>
          <p className="text-xs text-slate-500 max-w-md">
            Resume screening, candidate ranking, and interview preparation powered by AI.
          </p>
          <p className="text-[11px] text-slate-600">
            Built with FastAPI, React, and local AI models · © 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
