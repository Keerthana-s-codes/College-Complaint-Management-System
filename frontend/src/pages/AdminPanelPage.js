import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { MessageSquare, Search, Shield, Trash2, Users, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { deleteComplaintApi, getComplaintsApi, updateComplaintApi } from "../services/complaintService";
import { getUsersApi, updateUserRoleApi } from "../services/userService";
import AppShell from "../layouts/AppShell";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";
import Select from "../components/ui/Select";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import PageVisual from "../components/PageVisual";
import AdminWorkflowGuide from "../components/admin/AdminWorkflowGuide";
import { VISUALS } from "../constants/visuals";

const AdminPanelPage = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("complaints"); // complaints | users
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [manage, setManage] = useState(null);
  const [draftStatus, setDraftStatus] = useState("Pending");
  const [draftRemarks, setDraftRemarks] = useState("");

  useEffect(() => {
    if (manage) {
      setDraftStatus(manage.status);
      setDraftRemarks(manage.adminRemarks || "");
    }
  }, [manage]);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const data = await getComplaintsApi(user.token, statusFilter ? { status: statusFilter } : {});
      setComplaints(data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to fetch complaints.");
      toast.error(err.response?.data?.message || "Unable to fetch complaints.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, [statusFilter]);

  const saveManage = async () => {
    if (!manage) return;
    if (draftStatus === "Resolved" && !String(draftRemarks || "").trim()) {
      toast("Consider adding a short resolution note for the student.", { icon: "ℹ️" });
    }
    try {
      await updateComplaintApi(
        manage._id,
        { status: draftStatus, adminRemarks: draftRemarks },
        user.token
      );
      toast.success("Complaint updated.");
      setManage(null);
      fetchComplaints();
    } catch (e) {
      toast.error(e.response?.data?.message || "Unable to save changes.");
    }
  };

  const deleteComplaint = async (id) => {
    const ok = window.confirm("Delete this complaint? This action cannot be undone.");
    if (!ok) return;
    try {
      await deleteComplaintApi(id, user.token);
      toast.success("Complaint deleted.");
      fetchComplaints();
    } catch (e) {
      toast.error(e.response?.data?.message || "Unable to delete complaint.");
    }
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsersApi(user.token);
      setUsers(data);
    } catch (e) {
      toast.error(e.response?.data?.message || "Unable to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (tab === "users") fetchUsers();
  }, [tab]);

  const filteredComplaints = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return complaints;
    return complaints.filter((c) => {
      const student = `${c.userId?.name || ""} ${c.userId?.email || ""}`.toLowerCase();
      return (
        String(c.ticketId || "").toLowerCase().includes(q) ||
        String(c.title || "").toLowerCase().includes(q) ||
        String(c.description || "").toLowerCase().includes(q) ||
        String(c.adminRemarks || "").toLowerCase().includes(q) ||
        student.includes(q)
      );
    });
  }, [complaints, search]);

  const analytics = useMemo(() => {
    const total = complaints.length;
    const pending = complaints.filter((x) => x.status === "Pending").length;
    const inProg = complaints.filter((x) => x.status === "In Progress").length;
    const resolved = complaints.filter((x) => x.status === "Resolved").length;
    return { total, pending, inProg, resolved };
  }, [complaints]);

  return (
    <AppShell
      title="Admin panel"
      subtitle="Review tickets, update status, write student-facing notes, and manage campus accounts."
      right={
        <div className="hidden items-center gap-2 sm:flex">
          <Button variant={tab === "complaints" ? "primary" : "secondary"} onClick={() => setTab("complaints")}>
            <Shield className="h-4 w-4" />
            Complaints
          </Button>
          <Button variant={tab === "users" ? "primary" : "secondary"} onClick={() => setTab("users")}>
            <Users className="h-4 w-4" />
            Users
          </Button>
        </div>
      }
    >
      {error && (
        <div className="mb-5 rounded-2xl border border-rose-200/60 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-200">
          {error}
        </div>
      )}

      <Card className="relative mb-5 overflow-hidden border-slate-200/60 p-0 dark:border-slate-800/60">
        <div className="relative h-28 sm:h-32 md:h-36">
          <PageVisual
            src={VISUALS.adminOverview}
            alt="Operations and analytics overview"
            className="absolute inset-0"
            imgClassName="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/55 to-transparent dark:from-slate-950/90" />
          <div className="relative flex h-full flex-col justify-center px-5 py-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-white/75">Admin overview</div>
            <div className="mt-1 max-w-lg text-sm font-semibold text-white">
              Monitor complaints, filter by status, and keep campus operations organized.
            </div>
          </div>
        </div>
      </Card>

      <div className="flex items-center gap-2 sm:hidden">
        <Button variant={tab === "complaints" ? "primary" : "secondary"} className="flex-1" onClick={() => setTab("complaints")}>
          Complaints
        </Button>
        <Button variant={tab === "users" ? "primary" : "secondary"} className="flex-1" onClick={() => setTab("users")}>
          Users
        </Button>
      </div>

      {tab === "complaints" && (
        <>
          <AdminWorkflowGuide />

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Total tickets", value: analytics.total },
              { label: "Pending", value: analytics.pending },
              { label: "In progress", value: analytics.inProg },
              { label: "Resolved", value: analytics.resolved }
            ].map((a) => (
              <Card key={a.label} className="p-4">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{a.label}</div>
                <div className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{a.value}</div>
              </Card>
            ))}
          </div>

          <div className="mt-4 grid gap-3 lg:grid-cols-[1fr,220px]">
            <Card className="p-4">
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by ticket, title, description, student..."
                  className="pl-11"
                />
              </div>
            </Card>
            <Card className="p-4">
              <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="">All statuses</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </Select>
            </Card>
          </div>

          <Card className="mt-4 overflow-hidden">
            <div className="border-b border-slate-200/60 bg-white/60 px-5 py-4 text-sm font-semibold text-slate-900 dark:border-slate-800/60 dark:bg-slate-950/30 dark:text-white">
              Complaint management
              <span className="ml-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                ({filteredComplaints.length})
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-[900px] w-full text-left text-sm">
                <thead className="bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-950/30 dark:text-slate-400">
                  <tr>
                    <th className="px-5 py-3">Ticket</th>
                    <th className="px-5 py-3">Title</th>
                    <th className="px-5 py-3">Student</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Created</th>
                    <th className="px-5 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
                  {loading ? (
                    [...Array(6)].map((_, i) => (
                      <tr key={i} className="animate-pulse">
                        <td className="px-5 py-4" colSpan={6}>
                          <div className="h-10 rounded-2xl bg-slate-200/60 dark:bg-slate-800/50" />
                        </td>
                      </tr>
                    ))
                  ) : filteredComplaints.length ? (
                    filteredComplaints.map((c, idx) => (
                      <motion.tr
                        key={c._id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: idx * 0.01 }}
                        className="bg-white/40 dark:bg-slate-950/10"
                      >
                        <td className="px-5 py-4 font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
                          {c.ticketId}
                        </td>
                        <td className="px-5 py-4">
                          <div className="font-semibold text-slate-900 dark:text-white">{c.title}</div>
                          <div className="mt-1 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                            {c.description}
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="font-semibold text-slate-900 dark:text-white">
                            {c.userId?.name || "—"}
                          </div>
                          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {c.userId?.email || "—"}
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <Badge tone={c.status} />
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-500 dark:text-slate-400">
                          {new Date(c.createdAt).toLocaleString()}
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="secondary"
                              className="px-3"
                              onClick={() => setManage(c)}
                              title="Update status and staff notes"
                            >
                              <MessageSquare className="h-4 w-4" />
                              Manage
                            </Button>
                            <Button
                              variant="danger"
                              onClick={() => deleteComplaint(c._id)}
                              className="px-3"
                              title="Delete complaint"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td className="px-5 py-10 text-center text-sm text-slate-600 dark:text-slate-300" colSpan={6}>
                        No complaints found for the current filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {tab === "users" && (
        <Card className="mt-4 overflow-hidden">
          <div className="border-b border-slate-200/60 bg-white/60 px-5 py-4 text-sm font-semibold text-slate-900 dark:border-slate-800/60 dark:bg-slate-950/30 dark:text-white">
            User management
            <span className="ml-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              ({users.length})
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-[760px] w-full text-left text-sm">
              <thead className="bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-950/30 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-5 py-3">Role</th>
                  <th className="px-5 py-3">Created</th>
                  <th className="px-5 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
                {loading ? (
                  [...Array(6)].map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td className="px-5 py-4" colSpan={5}>
                        <div className="h-10 rounded-2xl bg-slate-200/60 dark:bg-slate-800/50" />
                      </td>
                    </tr>
                  ))
                ) : (
                  users.map((u) => (
                    <tr key={u.id} className="bg-white/40 dark:bg-slate-950/10">
                      <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">{u.name}</td>
                      <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{u.email}</td>
                      <td className="px-5 py-4">
                        <Badge tone={u.role === "admin" ? "Resolved" : "Pending"}>{u.role}</Badge>
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-500 dark:text-slate-400">
                        {new Date(u.createdAt).toLocaleString()}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Select
                            value={u.role}
                            onChange={async (e) => {
                              try {
                                const role = e.target.value;
                                await updateUserRoleApi(u.id, role, user.token);
                                toast.success("User role updated.");
                                fetchUsers();
                              } catch (e2) {
                                toast.error(e2.response?.data?.message || "Unable to update role.");
                              }
                            }}
                            className="w-[160px] py-2"
                          >
                            <option value="user">user</option>
                            <option value="admin">admin</option>
                          </Select>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}
      {manage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            aria-label="Close dialog"
            onClick={() => setManage(null)}
          />
          <Card className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto p-6 shadow-soft">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Ticket {manage.ticketId}
                </div>
                <div className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">{manage.title}</div>
                <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {manage.userId?.name} · {manage.userId?.email}
                </div>
              </div>
              <button
                type="button"
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                onClick={() => setManage(null)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-200/60 bg-white/60 p-4 text-sm text-slate-700 dark:border-slate-800/60 dark:bg-slate-950/30 dark:text-slate-200">
              {manage.description}
            </div>

            <div className="mt-4">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Status</label>
              <Select
                className="mt-2"
                value={draftStatus}
                onChange={(e) => setDraftStatus(e.target.value)}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </Select>
            </div>

            <div className="mt-4">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Staff notes for the student
              </label>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Shown when the student opens Track ticket with their ticket number. Use plain language (what you did,
                when maintenance will visit, or how the issue was closed).
              </p>
              <Textarea
                className="mt-2"
                rows={4}
                value={draftRemarks}
                onChange={(e) => setDraftRemarks(e.target.value)}
                placeholder="Example: Facilities inspected Block B Wi‑Fi on 12 May. Router replaced; please confirm if signal is stable."
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <Button type="button" onClick={saveManage}>
                Save changes
              </Button>
              <Button type="button" variant="secondary" onClick={() => setManage(null)}>
                Cancel
              </Button>
            </div>
          </Card>
        </div>
      )}
    </AppShell>
  );
};

export default AdminPanelPage;
