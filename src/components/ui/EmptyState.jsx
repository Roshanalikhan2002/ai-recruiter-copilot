import Button from "./Button";

/**
 * Enhanced empty state with optional secondary action and tip cards.
 */
export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondary,
  tips = [],
  className = "",
}) {
  return (
    <div className={`flex flex-col items-center justify-center text-center py-12 sm:py-16 px-4 sm:px-6 ${className}`}>
      <div className="glass-strong rounded-3xl p-8 sm:p-10 max-w-lg w-full">
        {Icon && (
          <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-electric-600/20 to-cyan-500/10 border border-electric-500/20 flex items-center justify-center mx-auto mb-6">
            <Icon className="w-10 h-10 text-cyan-400" />
          </div>
        )}
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6 light:text-slate-500">{description}</p>

        {tips.length > 0 && (
          <div className="grid gap-2 mb-6 text-left">
            {tips.map((tip, i) => (
              <div key={i} className="flex items-start gap-2.5 glass rounded-xl px-3 py-2.5 text-xs text-slate-400">
                {tip.icon && <tip.icon className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />}
                <span>{tip.text}</span>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          {actionLabel && onAction && (
            <Button onClick={onAction} size="md" className="w-full sm:w-auto min-w-[160px]">
              {actionLabel}
            </Button>
          )}
          {secondaryLabel && onSecondary && (
            <Button onClick={onSecondary} variant="secondary" size="md" className="w-full sm:w-auto min-w-[160px]">
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
