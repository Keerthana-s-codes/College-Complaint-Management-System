export default function Textarea({ className = "", ...props }) {
  return (
    <textarea
      className={
        "w-full resize-none rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-200 dark:border-slate-800/70 dark:bg-slate-950/40 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-slate-600 dark:focus:ring-slate-800 " +
        className
      }
      {...props}
    />
  );
}

