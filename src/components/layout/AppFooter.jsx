export default function AppFooter({ className = "" }) {
  return (
    <footer className={`text-center py-4 px-4 border-t border-white/10 ${className}`}>
      <p className="text-xs text-slate-500">
        Built with FastAPI, React, and local AI models.
      </p>
      <p className="text-[10px] text-slate-600 mt-0.5">
        AI Recruiter Copilot · Resume screening, candidate ranking, and interview preparation powered by AI.
      </p>
    </footer>
  );
}
