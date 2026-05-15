export default function Card({ className = "", children }) {
  return (
    <div
      className={
        "rounded-3xl border border-slate-200/60 bg-white/60 shadow-soft backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/40 " +
        className
      }
    >
      {children}
    </div>
  );
}

