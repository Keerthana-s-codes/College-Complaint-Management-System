import { Loader2 } from "lucide-react";

export default function LoadingScreen({ label = "Loading..." }) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-6xl items-center justify-center px-4">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200/60 bg-white/60 px-5 py-4 shadow-sm backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/40">
        <Loader2 className="h-5 w-5 animate-spin text-slate-700 dark:text-slate-200" />
        <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">{label}</div>
      </div>
    </div>
  );
}

