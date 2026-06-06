export default function SummaryCard({ title, value, subtitle, icon: Icon, trend, accent = "cyan" }) {
  const accents = {
    cyan: "from-cyan-500/20 to-cyan-500/5 text-cyan-400",
    emerald: "from-emerald-500/20 to-emerald-500/5 text-emerald-400",
    purple: "from-purple-500/20 to-purple-500/5 text-purple-400",
    blue: "from-electric-500/20 to-electric-500/5 text-electric-400",
  };

  return (
    <div className="glass rounded-2xl p-5 hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5 group">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2.5 rounded-xl bg-linear-to-br ${accents[accent]}`}>
          {Icon && <Icon className="w-5 h-5" />}
        </div>
        {trend && (
          <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
            {trend}
          </span>
        )}
      </div>
      <p className="text-2xl sm:text-3xl font-bold mb-1">{value}</p>
      <p className="text-sm font-medium text-slate-300 light:text-slate-600">{title}</p>
      {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
    </div>
  );
}
