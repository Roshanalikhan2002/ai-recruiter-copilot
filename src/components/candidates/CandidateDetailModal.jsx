import { useEffect } from "react";
import { Download, CheckCircle2, AlertTriangle, MessageSquare, ArrowRight, X, FileJson } from "lucide-react";
import Badge from "../ui/Badge";
import ScoreCircle from "../ui/ScoreCircle";
import Button from "../ui/Button";
import { useToast } from "../../context/ToastContext";
import { exportSingleCandidateJSON, exportCandidatePDF } from "../../utils/export";

export default function CandidateDetailModal({ candidate, isOpen, onClose }) {
  const { addToast } = useToast();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !candidate) return null;

  const handleExportPDF = () => {
    try {
      exportCandidatePDF(candidate);
      addToast(`PDF report opened for ${candidate.name} — use Print → Save as PDF`, "success");
    } catch (err) {
      addToast(err instanceof Error ? err.message : "PDF export failed", "error");
    }
  };

  const handleExportJSON = () => {
    exportSingleCandidateJSON(candidate);
    addToast(`JSON report for ${candidate.name} downloaded`, "success");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal
        className="relative glass-strong w-full h-[95dvh] md:h-auto md:max-h-[90vh] md:max-w-2xl lg:max-w-3xl rounded-t-2xl md:rounded-2xl overflow-hidden flex flex-col animate-slide-up"
      >
        <div className="px-5 py-4 border-b border-white/10 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-xl bg-linear-to-br from-electric-500 to-purple-500 flex items-center justify-center text-lg font-bold shrink-0">
                {candidate.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div className="min-w-0">
                <h2 className="text-xl font-bold truncate">{candidate.name}</h2>
                <Badge recommendation={candidate.recommendation} className="mt-1">
                  {candidate.recommendation}
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <ScoreCircle score={candidate.matchScore} size={64} />
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-y-auto flex-1 p-5 space-y-6 scrollbar-thin">
          <Section title="Resume Summary">
            <p className="text-sm text-slate-400 leading-relaxed light:text-slate-600">
              {candidate.resumeSummary}
            </p>
          </Section>

          <Section title="Matched Skills">
            <div className="flex flex-wrap gap-2">
              {candidate.matchedSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {skill}
                </span>
              ))}
            </div>
          </Section>

          <Section title="Missing Skills">
            <div className="flex flex-wrap gap-2">
              {candidate.missingSkills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Section>

          <Section title="Strengths">
            <ul className="space-y-2">
              {candidate.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300 light:text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  {s}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Concerns / Red Flags">
            <ul className="space-y-2">
              {candidate.concerns.map((c, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300 light:text-slate-600">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  {c}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="AI-Generated Interview Questions" icon={MessageSquare}>
            <ol className="space-y-3">
              {candidate.interviewQuestions.map((q, i) => (
                <li
                  key={i}
                  className="text-sm text-slate-300 glass rounded-xl px-4 py-3 light:text-slate-600"
                >
                  <span className="text-cyan-400 font-semibold mr-2">{i + 1}.</span>
                  {q}
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Suggested Next Step">
            <div className="glass rounded-xl px-4 py-3 flex items-start gap-3 border border-cyan-500/20">
              <ArrowRight className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <p className="text-sm text-slate-300 light:text-slate-600">{candidate.suggestedNextStep}</p>
            </div>
          </Section>
        </div>

        <div className="px-5 py-4 border-t border-white/10 shrink-0 flex flex-col sm:flex-row gap-3">
          <Button onClick={handleExportPDF} variant="primary" icon={Download} className="flex-1">
            Download PDF Report
          </Button>
          <Button onClick={handleExportJSON} variant="secondary" icon={FileJson} className="sm:w-auto">
            Export JSON
          </Button>
          <Button onClick={onClose} variant="ghost" className="sm:w-auto">
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, icon: Icon, children }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2 light:text-slate-700">
        {Icon && <Icon className="w-4 h-4 text-cyan-400" />}
        {title}
      </h3>
      {children}
    </div>
  );
}
