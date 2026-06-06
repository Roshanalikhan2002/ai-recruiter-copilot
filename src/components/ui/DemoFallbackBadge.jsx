/** Shown when demo/sample data is active instead of live API results */
export default function DemoFallbackBadge({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30 ${className}`}
      title="Results are from demo data, not live AI analysis"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
      Demo data active
    </span>
  );
}
