const recommendationStyles = {
  "Strong Fit": "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  "Good Fit": "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
  "Needs Review": "bg-amber-500/15 text-amber-400 border-amber-500/30",
};

const variantStyles = {
  default: "bg-white/10 text-slate-300 border-white/10 light:bg-slate-100 light:text-slate-600 light:border-slate-200",
  accent: "bg-electric-500/15 text-electric-400 border-electric-500/30",
  purple: "bg-purple-500/15 text-purple-400 border-purple-500/30",
};

export default function Badge({ children, variant = "default", recommendation, className = "" }) {
  const style = recommendation
    ? recommendationStyles[recommendation] || variantStyles.default
    : variantStyles[variant] || variantStyles.default;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${style} ${className}`}
    >
      {children}
    </span>
  );
}
