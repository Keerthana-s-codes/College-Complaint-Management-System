import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getComplaintsApi } from "../services/complaintService";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Search, Ticket } from "lucide-react";
import AppShell from "../layouts/AppShell";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import PageVisual from "../components/PageVisual";
import { VISUALS } from "../constants/visuals";

const ComplaintStatusPage = () => {
  const { user } = useAuth();
  const [ticketId, setTicketId] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const searchTicket = async (e) => {
    e.preventDefault();
    if (!ticketId) {
      setError("Please enter a ticket ID.");
      return;
    }

    try {
      setError("");
      setLoading(true);
      const data = await getComplaintsApi(user.token, { ticketId });
      if (!data.length) {
        setResult(null);
        setError("No complaint found for this ticket ID.");
        toast.error("No complaint found for this ticket ID.");
      } else {
        setResult(data[0]);
        toast.success("Ticket found.");
      }
    } catch (err) {
      setResult(null);
      setError(err.response?.data?.message || "Search failed.");
      toast.error(err.response?.data?.message || "Search failed.");
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { key: "Pending", label: "Pending" },
    { key: "In Progress", label: "In progress" },
    { key: "Resolved", label: "Resolved" }
  ];

  const activeIndex = result ? steps.findIndex((s) => s.key === result.status) : -1;

  return (
    <AppShell
      title="Track ticket"
      subtitle="Search by Ticket ID and view the current status timeline."
    >
      <div className="grid gap-4 lg:grid-cols-[1.1fr,0.9fr]">
        <Card className="p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                Search ticket
              </div>
              <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Paste your Ticket ID (example: <span className="font-mono">TKT384928481</span>).
              </div>
            </div>
            <div className="rounded-2xl bg-slate-900/90 p-3 text-white shadow-sm dark:bg-white dark:text-slate-900">
              <Ticket className="h-5 w-5" />
            </div>
          </div>

          {error && (
            <div className="mt-5 rounded-2xl border border-rose-200/60 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-200">
              {error}
            </div>
          )}

          <form className="mt-6 flex flex-col gap-3 sm:flex-row" onSubmit={searchTicket}>
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                type="text"
                placeholder="Enter Ticket ID"
                value={ticketId}
                onChange={(e) => setTicketId(e.target.value)}
                className="pl-11"
              />
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </Button>
          </form>

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-6 rounded-3xl border border-slate-200/60 bg-white/70 p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950/30"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {result.title}
                  </div>
                  <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Created: {new Date(result.createdAt).toLocaleString()}
                  </div>
                </div>
                <Badge tone={result.status} />
              </div>
              <div className="mt-4 text-sm text-slate-700 dark:text-slate-200">
                {result.description}
              </div>
              {result.adminRemarks && (
                <div className="mt-5 rounded-2xl border border-indigo-200/50 bg-indigo-50/80 p-4 dark:border-indigo-900/40 dark:bg-indigo-950/40">
                  <div className="text-xs font-semibold uppercase tracking-wide text-indigo-800 dark:text-indigo-200">
                    Update from staff
                  </div>
                  <div className="mt-2 text-sm text-indigo-950 dark:text-indigo-50">{result.adminRemarks}</div>
                </div>
              )}
            </motion.div>
          )}
        </Card>

        <Card className="p-6">
          <div className="text-sm font-semibold text-slate-900 dark:text-white">Status timeline</div>
          <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Current stage is highlighted.
          </div>

          <div className="mt-6 space-y-4">
            {steps.map((s, idx) => {
              const isActive = activeIndex === idx;
              const isDone = activeIndex > idx;
              return (
                <div key={s.key} className="flex items-start gap-4">
                  <div
                    className={
                      "mt-1 h-3 w-3 rounded-full " +
                      (isDone
                        ? "bg-emerald-500"
                        : isActive
                          ? "bg-amber-500"
                          : "bg-slate-300 dark:bg-slate-700")
                    }
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={
                          "text-sm font-semibold " +
                          (isActive
                            ? "text-slate-900 dark:text-white"
                            : "text-slate-700 dark:text-slate-200")
                        }
                      >
                        {s.label}
                      </div>
                      {isActive && result?.status && <Badge tone={result.status} />}
                    </div>
                    <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {s.key === "Pending" && "Your complaint is recorded and queued for review."}
                      {s.key === "In Progress" && "The admin team is actively working on it."}
                      {s.key === "Resolved" && "The issue is resolved and closed."}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/60 ring-1 ring-slate-200/30 dark:border-slate-800/60 dark:ring-slate-800/40">
            <div className="aspect-[16/10] max-h-44">
              <PageVisual
                src={VISUALS.trackingPlanning}
                alt="Tracking complaint progress"
                className="h-full w-full"
                imgClassName="object-cover"
              />
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
};

export default ComplaintStatusPage;
