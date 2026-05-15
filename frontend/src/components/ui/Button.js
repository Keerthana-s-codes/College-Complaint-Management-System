const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-slate-400/50 disabled:opacity-60 disabled:pointer-events-none";

const variants = {
  primary:
    "bg-slate-900 text-white shadow-soft hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100",
  secondary:
    "border border-slate-200/60 bg-white/70 text-slate-800 shadow-sm backdrop-blur hover:bg-white dark:border-slate-800/60 dark:bg-slate-950/40 dark:text-white dark:hover:bg-slate-900",
  danger: "bg-rose-600 text-white shadow-soft hover:bg-rose-700",
  ghost:
    "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900/50"
};

export default function Button({ variant = "primary", className = "", ...props }) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

