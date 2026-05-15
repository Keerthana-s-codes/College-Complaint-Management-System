const map = {
  Pending: "bg-slate-500/15 text-slate-700 dark:text-slate-300",
  "In Progress": "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  Resolved: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
};

export default function Badge({ tone = "Pending", className = "", children }) {
  return (
    <span className={"rounded-full px-3 py-1 text-xs font-semibold " + (map[tone] || map.Pending) + " " + className}>
      {children ?? tone}
    </span>
  );
}

