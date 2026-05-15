import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Clock3, PlusCircle, ShieldCheck, Ticket, TrendingUp } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getComplaintsApi } from "../services/complaintService";
import AppShell from "../layouts/AppShell";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import PageVisual from "../components/PageVisual";
import { VISUALS } from "../constants/visuals";

const DashboardPage = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        setLoading(true);
        const data = await getComplaintsApi(user.token);
        setComplaints(data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to fetch complaints.");
        toast.error(err.response?.data?.message || "Unable to fetch complaints.");
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, [user.token]);

  const stats = useMemo(() => {
    const total = complaints.length;
    const pending = complaints.filter((c) => c.status === "Pending").length;
    const inProgress = complaints.filter((c) => c.status === "In Progress").length;
    const resolved = complaints.filter((c) => c.status === "Resolved").length;
    return { total, pending, inProgress, resolved };
  }, [complaints]);

  return (
    <AppShell
      title="Dashboard"
      subtitle="Your complaint overview, tracking and recent activity."
      right={
        <Link to="/complaints/new">
          <Button className="hidden sm:inline-flex">
            <PlusCircle className="h-4 w-4" />
            Submit
          </Button>
        </Link>
      }
    >
      <div className="relative">
      <div
        className="pointer-events-none absolute -right-24 top-24 hidden h-72 w-72 rounded-full bg-cover opacity-[0.14] blur-3xl dark:opacity-[0.1] xl:block"
        style={{ backgroundImage: `url('${VISUALS.dashboardAnalytics}')` }}
      />

      {error && (
        <div className="mb-5 rounded-2xl border border-rose-200/60 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-200">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total complaints", value: stats.total, icon: TrendingUp },
          { label: "Pending", value: stats.pending, icon: Clock3 },
          { label: "In progress", value: stats.inProgress, icon: Ticket },
          { label: "Resolved", value: stats.resolved, icon: ShieldCheck }
        ].map((s) => (
          <Card key={s.label} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{s.label}</div>
                <div className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                  {loading ? "—" : s.value}
                </div>
              </div>
              <div className="rounded-2xl bg-slate-900/90 p-3 text-white shadow-sm dark:bg-white dark:text-slate-900">
                <s.icon className="h-5 w-5" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr,1fr]">
        <Card className="p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white">Recent complaints</div>
              <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Latest submissions with Ticket IDs.
              </div>
            </div>
            <Link to="/complaints/status" className="text-sm font-semibold text-slate-700 hover:underline dark:text-slate-200">
              Track →
            </Link>
          </div>

          <div className="mt-5 space-y-3">
            {loading ? (
              <div className="space-y-3">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="h-16 animate-pulse rounded-2xl border border-slate-200/60 bg-white/60 dark:border-slate-800/60 dark:bg-slate-950/40"
                  />
                ))}
              </div>
            ) : complaints.length ? (
              complaints.slice(0, 6).map((c, idx) => (
                <motion.div
                  key={c._id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  className="rounded-2xl border border-slate-200/60 bg-white/70 p-4 shadow-sm dark:border-slate-800/60 dark:bg-slate-950/30"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {c.title}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">{c.ticketId}</span>
                        <span>•</span>
                        <span>{new Date(c.createdAt).toLocaleString()}</span>
                      </div>
                      {c.adminRemarks && (
                        <div className="mt-2 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                          Staff note: {c.adminRemarks}
                        </div>
                      )}
                    </div>
                    <Badge tone={c.status} />
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="rounded-2xl border border-slate-200/60 bg-white/60 p-5 text-center text-sm text-slate-700 dark:border-slate-800/60 dark:bg-slate-950/40 dark:text-slate-200">
                <div className="mx-auto mb-4 max-h-36 max-w-[220px] overflow-hidden rounded-2xl ring-1 ring-slate-200/60 dark:ring-slate-700/60">
                  <PageVisual
                    src={VISUALS.emptyInbox}
                    alt="No complaints yet"
                    className="aspect-[4/3] w-full"
                    imgClassName="object-cover"
                  />
                </div>
                No complaints yet. Submit your first complaint to generate a Ticket ID.
                <div className="mt-4 flex justify-center">
                  <Link to="/complaints/new">
                    <Button>
                      <PlusCircle className="h-4 w-4" />
                      Submit complaint
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-sm font-semibold text-slate-900 dark:text-white">Tips</div>
          <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            A smoother workflow for faster resolution.
          </div>
          <div className="mt-5 space-y-3">
            {[
              { t: "Write a clear title", d: "Include location and issue type." },
              { t: "Add useful details", d: "What happened, when, and where." },
              { t: "Track via Ticket ID", d: "Use Track page to check updates." }
            ].map((x) => (
              <div
                key={x.t}
                className="rounded-2xl border border-slate-200/60 bg-white/70 p-4 text-sm dark:border-slate-800/60 dark:bg-slate-950/30"
              >
                <div className="font-semibold text-slate-900 dark:text-white">{x.t}</div>
                <div className="mt-1 text-slate-600 dark:text-slate-300">{x.d}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/60 ring-1 ring-slate-200/30 dark:border-slate-800/60 dark:ring-slate-800/40">
            <div className="aspect-[16/10] max-h-44">
              <PageVisual
                src={VISUALS.dashboardAnalytics}
                alt="Dashboard overview"
                className="h-full w-full"
                imgClassName="object-cover"
              />
            </div>
          </div>
        </Card>
      </div>
      </div>
    </AppShell>
  );
};

export default DashboardPage;
