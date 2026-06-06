import { ChevronRight, Briefcase, AlertCircle, CheckCircle2 } from "lucide-react";
import ScoreCircle from "../ui/ScoreCircle";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

export default function CandidateCard({ candidate, onViewDetails }) {
  const initials = candidate.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className="glass rounded-2xl p-5 w-full group hover:bg-white/10 hover:-translate-y-1 hover:shadow-xl hover:shadow-electric-500/5 transition-all duration-300 light:hover:shadow-lg light:hover:shadow-slate-200/50">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-linear-to-br from-electric-500 to-purple-500 flex items-center justify-center text-sm font-bold shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold truncate group-hover:text-cyan-400 transition-colors">
              {candidate.name}
            </h3>
            <Badge recommendation={candidate.recommendation}>{candidate.recommendation}</Badge>
          </div>
        </div>
        <ScoreCircle score={candidate.matchScore} size={56} strokeWidth={4} />
      </div>

      <p className="text-sm text-slate-400 line-clamp-2 mb-4 light:text-slate-600">{candidate.summary}</p>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="glass rounded-lg px-3 py-2">
          <p className="text-xs text-slate-500 mb-0.5">Skill Match</p>
          <p className="text-sm font-semibold text-cyan-400">{candidate.skillMatch}%</p>
        </div>
        <div className="glass rounded-lg px-3 py-2">
          <p className="text-xs text-slate-500 mb-0.5 flex items-center gap-1">
            <Briefcase className="w-3 h-3" /> Experience
          </p>
          <p className="text-sm font-semibold">{candidate.experienceYears} yrs</p>
        </div>
      </div>

      {candidate.matchedSkills?.length > 0 && (
        <div className="mb-3">
          <p className="text-xs text-slate-500 mb-1.5 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Matched Skills
          </p>
          <div className="flex flex-wrap gap-1.5">
            {candidate.matchedSkills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="text-xs px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
              >
                {skill}
              </span>
            ))}
            {candidate.matchedSkills.length > 4 && (
              <span className="text-xs text-slate-500">+{candidate.matchedSkills.length - 4}</span>
            )}
          </div>
        </div>
      )}

      {candidate.missingSkills.length > 0 && (
        <div className="flex items-start gap-2 mb-4">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="flex flex-wrap gap-1.5">
            {candidate.missingSkills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="text-xs px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20"
              >
                {skill}
              </span>
            ))}
            {candidate.missingSkills.length > 3 && (
              <span className="text-xs text-slate-500">+{candidate.missingSkills.length - 3} more</span>
            )}
          </div>
        </div>
      )}

      <Button
        variant="secondary"
        size="sm"
        className="w-full group-hover:border-cyan-500/30"
        onClick={() => onViewDetails(candidate)}
      >
        View Details
        <ChevronRight className="w-4 h-4" />
      </Button>
    </div>
  );
}
