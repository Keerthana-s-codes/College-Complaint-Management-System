export default function Select({ className = "", children, ...props }) {
  return (
    <select
      className={
        "w-full rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 dark:border-slate-800/70 dark:bg-slate-950/40 dark:text-white dark:focus:border-slate-600 dark:focus:ring-slate-800 " +
        className
      }
      {...props}
    >
      {children}
    </select>
  );
}

