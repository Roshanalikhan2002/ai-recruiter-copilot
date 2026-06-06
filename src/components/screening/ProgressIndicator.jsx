import { Loader2, CheckCircle2 } from "lucide-react";

const steps = [
  "Parsing resumes",
  "Extracting skills",
  "Matching against job description",
  "Generating rankings",
];

export default function ProgressIndicator({ progress = 0, isComplete = false }) {
  const activeStep = Math.min(Math.floor((progress / 100) * steps.length), steps.length - 1);

  return (
    <div className="glass-strong rounded-2xl p-6 space-y-6">
      <div className="flex items-center gap-3">
        {isComplete ? (
          <CheckCircle2 className="w-6 h-6 text-emerald-400" />
        ) : (
          <Loader2 className="w-6 h-6 text-cyan-400 animate-spin" />
        )}
        <div>
          <p className="font-semibold">
            {isComplete ? "Analysis Complete" : "Analyzing Candidates..."}
          </p>
          <p className="text-sm text-slate-500">
            {isComplete ? "Your results are ready to review" : steps[activeStep]}
          </p>
        </div>
      </div>

      <div className="relative h-2 rounded-full bg-white/10 overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-electric-600 to-cyan-400 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {steps.map((step, i) => (
          <div
            key={step}
            className={`text-xs px-2 py-1.5 rounded-lg text-center transition-colors ${
              i <= activeStep
                ? "bg-cyan-500/15 text-cyan-400"
                : "bg-white/5 text-slate-600"
            }`}
          >
            {step}
          </div>
        ))}
      </div>
    </div>
  );
}
