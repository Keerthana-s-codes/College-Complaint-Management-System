import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ClipboardList,
  MessageSquareText,
  PlayCircle,
  Search,
  ShieldCheck
} from "lucide-react";
import Card from "../ui/Card";
import Button from "../ui/Button";

const STEPS = [
  {
    icon: Search,
    title: "Find the ticket",
    body: "Use search (ticket number, title, student name) or filter by status. Open **Manage** on the row to see the full complaint."
  },
  {
    icon: PlayCircle,
    title: "Acknowledge & prioritise",
    body: "New items start as **Pending**. When your team starts work, set status to **In progress**. Students immediately see the updated stage when they track their ticket."
  },
  {
    icon: MessageSquareText,
    title: "Keep students informed",
    body: "Write clear **notes for the student**: what you checked, expected timeline, or what you need from them. These notes appear on their **Track ticket** screen."
  },
  {
    icon: ShieldCheck,
    title: "Close when fixed",
    body: "When the issue is resolved on campus, set status to **Resolved** and summarise what was done in the notes so the student has a written record."
  }
];

export default function AdminWorkflowGuide() {
  const [open, setOpen] = useState(true);

  return (
    <Card className="mb-5 overflow-hidden border-indigo-200/40 bg-gradient-to-br from-indigo-50/90 via-white/90 to-slate-50/90 p-0 dark:border-indigo-900/30 dark:from-indigo-950/40 dark:via-slate-950/50 dark:to-slate-950/40">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-white/50 dark:hover:bg-slate-900/30"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-indigo-600 p-2.5 text-white shadow-sm dark:bg-indigo-500">
            <ClipboardList className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              How to resolve complaints on this desk
            </div>
            <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Step-by-step workflow for campus staff — tap to {open ? "collapse" : "expand"}
            </div>
          </div>
        </div>
        <ChevronDown className={`h-5 w-5 shrink-0 text-slate-500 transition ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-indigo-100/80 dark:border-indigo-900/40"
          >
            <div className="grid gap-3 px-5 pb-5 pt-2 sm:grid-cols-2">
              {STEPS.map((s, i) => (
                <div
                  key={s.title}
                  className="rounded-2xl border border-slate-200/70 bg-white/80 p-4 shadow-sm dark:border-slate-700/60 dark:bg-slate-900/40"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-xs font-bold text-white dark:bg-white dark:text-slate-900">
                      {i + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <s.icon className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">{s.title}</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 [&_strong]:font-semibold [&_strong]:text-slate-800 dark:[&_strong]:text-white">
                        {s.body.split("**").map((part, j) =>
                          j % 2 === 1 ? (
                            <strong key={j}>{part}</strong>
                          ) : (
                            <span key={j}>{part}</span>
                          )
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/60 px-5 py-3 dark:border-slate-800/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tip: whenever you change status, add staff notes so students see updates when they track their ticket number.
              </p>
              <Button variant="secondary" className="text-xs" type="button" onClick={() => setOpen(false)}>
                Got it — hide guide
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}
