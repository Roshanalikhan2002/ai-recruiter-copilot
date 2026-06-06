export default function ChartPlaceholder({
  title,
  type = "bar",
  height = "h-48",
  distribution,
  total = 0,
}) {
  const bars = [65, 82, 45, 91, 73, 88, 56, 79];

  const strongPct = total > 0 ? Math.round((distribution?.strongFit / total) * 100) : 0;
  const goodPct = total > 0 ? Math.round((distribution?.goodFit / total) * 100) : 0;
  const reviewPct = total > 0 ? Math.round((distribution?.needsReview / total) * 100) : 0;

  return (
    <div className="glass rounded-2xl p-5">
      <h3 className="text-sm font-semibold mb-4">{title}</h3>
      <div className={`${height} flex items-end justify-between gap-2 px-2`}>
        {type === "bar" &&
          bars.map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full rounded-t-md bg-linear-to-t from-electric-600/80 to-cyan-400/60 transition-all duration-500 hover:from-electric-500 hover:to-cyan-300"
                style={{ height: `${h}%` }}
              />
              <span className="text-[10px] text-slate-600">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"][i]}
              </span>
            </div>
          ))}
        {type === "line" && (
          <div className="w-full h-full relative">
            <svg viewBox="0 0 300 120" className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,80 Q40,60 80,70 T160,40 T240,55 T300,20"
                fill="none"
                stroke="#06b6d4"
                strokeWidth="2"
              />
              <path
                d="M0,80 Q40,60 80,70 T160,40 T240,55 T300,20 V120 H0 Z"
                fill="url(#lineGrad)"
              />
            </svg>
          </div>
        )}
        {type === "donut" && (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
                {strongPct > 0 && (
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3"
                    strokeDasharray={`${strongPct} ${100 - strongPct}`}
                  />
                )}
                {goodPct > 0 && (
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="3"
                    strokeDasharray={`${goodPct} ${100 - goodPct}`}
                    strokeDashoffset={`-${strongPct}`}
                  />
                )}
                {reviewPct > 0 && (
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                    strokeDasharray={`${reviewPct} ${100 - reviewPct}`}
                    strokeDashoffset={`-${strongPct + goodPct}`}
                  />
                )}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold">{total}</span>
              </div>
            </div>
            <div className="flex gap-3 text-[10px]">
              <span className="text-emerald-400">Strong {distribution?.strongFit ?? 0}</span>
              <span className="text-cyan-400">Good {distribution?.goodFit ?? 0}</span>
              <span className="text-amber-400">Review {distribution?.needsReview ?? 0}</span>
            </div>
          </div>
        )}
      </div>
      <p className="text-xs text-slate-500 mt-3 text-center">
        {/* TODO: Replace with real chart library (Recharts/Chart.js) when backend provides data */}
        Chart placeholder — connect to analytics API
      </p>
    </div>
  );
}
