import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { createComplaintApi } from "../services/complaintService";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { ImageUp, Ticket, Wand2 } from "lucide-react";
import AppShell from "../layouts/AppShell";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";
import Select from "../components/ui/Select";
import Button from "../components/ui/Button";
import PageVisual from "../components/PageVisual";
import { VISUALS } from "../constants/visuals";

const SubmitComplaintPage = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({ title: "", description: "", category: "" });
  const [error, setError] = useState("");
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description) {
      setError("Title and description are mandatory.");
      return;
    }

    try {
      setError("");
      setLoading(true);
      const data = await createComplaintApi(form, user.token);
      setTicket(data);
      toast.success("Complaint submitted successfully.");
      setForm({ title: "", description: "", category: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Submission failed.");
      toast.error(err.response?.data?.message || "Submission failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell title="Submit complaint" subtitle="Create a ticket and start tracking status instantly.">
      <div className="grid gap-4 lg:grid-cols-[1.2fr,1fr]">
        <Card className="p-6">
          {error && (
            <div className="mb-5 rounded-2xl border border-rose-200/60 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-200">
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={onSubmit}>
            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Complaint title
              </label>
              <div className="mt-2">
                <Input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g., Wi‑Fi not working in Block B"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Category
                </label>
                <div className="mt-2">
                  <Select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    <option value="">Select category (optional)</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Hostel">Hostel</option>
                    <option value="Academics">Academics</option>
                    <option value="Transport">Transport</option>
                    <option value="Library">Library</option>
                    <option value="General">General</option>
                  </Select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Attachment (optional)
                </label>
                <div className="mt-2">
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/60 bg-white/70 px-4 py-3 text-sm text-slate-700 shadow-sm backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/40 dark:text-slate-200">
                    <div className="flex items-center gap-2">
                      <ImageUp className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                      Upload UI (optional)
                    </div>
                    <input
                      type="file"
                      className="w-[130px] text-xs text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white dark:file:bg-white dark:file:text-slate-900"
                      onChange={() => {}}
                    />
                  </div>
                  <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    Attachments can be enabled later; submit your complaint with text for now.
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Description
              </label>
              <div className="mt-2">
                <Textarea
                  rows={7}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Add relevant details: location, time, and what you’ve tried so far."
                />
              </div>
            </div>

            <Button type="submit" className="w-full sm:w-auto" disabled={loading}>
              {loading ? "Submitting..." : "Submit complaint"}
            </Button>
          </form>
        </Card>

        <div className="space-y-4">
          <Card className="overflow-hidden p-0">
            <div className="aspect-[16/10] max-h-52 w-full sm:max-h-56">
              <PageVisual
                src={VISUALS.supportHelpdesk}
                alt="Campus support and help desk"
                className="h-full w-full"
                imgClassName="object-cover"
              />
            </div>
            <div className="border-t border-slate-200/60 bg-white/60 px-5 py-4 backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/50">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">Campus support desk</div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Share enough detail so staff can resolve your ticket quickly.
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  Ticket preview
                </div>
                <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  After submission, your Ticket ID will appear here.
                </div>
              </div>
              <div className="rounded-2xl bg-slate-900/90 p-3 text-white shadow-sm dark:bg-white dark:text-slate-900">
                <Ticket className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-slate-200/60 bg-white/70 p-4 text-sm dark:border-slate-800/60 dark:bg-slate-950/30">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Ticket ID</div>
              <div className="mt-2 font-mono text-sm font-semibold text-slate-900 dark:text-white">
                {ticket?.ticketId || "TKT-—"}
              </div>
              <div className="mt-4 text-xs font-semibold text-slate-500 dark:text-slate-400">Status</div>
              <div className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
                {ticket?.status || "Pending"}
              </div>
            </div>
          </Card>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Card className="p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Wand2 className="h-4 w-4" />
                Better complaints = faster resolution
              </div>
              <div className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                Add the exact location, time, and impact. Keep it concise but informative.
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </AppShell>
  );
};

export default SubmitComplaintPage;
