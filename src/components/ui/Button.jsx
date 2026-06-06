const variants = {
  primary:
    "bg-linear-to-r from-electric-600 to-cyan-500 text-white shadow-lg shadow-electric-500/25 hover:shadow-electric-500/40 hover:brightness-110",
  secondary:
    "glass text-slate-200 hover:bg-white/10 dark:hover:bg-white/10 light:text-slate-700 light:hover:bg-slate-100",
  ghost: "text-slate-400 hover:text-white hover:bg-white/5 light:hover:bg-slate-100 light:hover:text-slate-900",
  outline:
    "border border-white/20 text-slate-200 hover:border-cyan-500/50 hover:text-cyan-400 light:border-slate-300 light:text-slate-700 light:hover:border-electric-500",
  danger: "bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs rounded-lg gap-1.5",
  md: "px-5 py-2.5 text-sm rounded-xl gap-2",
  lg: "px-6 py-3 text-base rounded-xl gap-2.5",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  icon: Icon,
  loading = false,
  disabled,
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}
      {children}
    </button>
  );
}
