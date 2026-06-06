export default function FilterTabs({ tabs, active, onChange, className = "" }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
            active === tab.value
              ? "bg-linear-to-r from-electric-600 to-cyan-500 text-white shadow-md shadow-electric-500/20"
              : "glass text-slate-400 hover:text-white hover:bg-white/10 light:hover:text-slate-900 light:hover:bg-slate-100"
          }`}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className={`ml-1.5 ${active === tab.value ? "text-white/80" : "text-slate-500"}`}>
              ({tab.count})
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
