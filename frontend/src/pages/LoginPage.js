import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { Lock, Mail } from "lucide-react";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import PageVisual from "../components/PageVisual";
import { VISUALS } from "../constants/visuals";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Email and password are required.");
      return;
    }

    try {
      setError("");
      setLoading(true);
      await login(form);
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
      toast.error(err.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex-1">
      <div className="pointer-events-none absolute inset-0 bg-radial-fade opacity-50" />
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.15] dark:opacity-[0.1]"
        style={{ backgroundImage: `url('${VISUALS.campusAmbient}')` }}
      />
      <div className="mx-auto grid max-w-6xl items-stretch gap-6 px-4 py-10 lg:grid-cols-2">
        <Card className="hidden overflow-hidden p-0 lg:block">
          <div className="relative min-h-[440px]">
            <div className="absolute inset-0">
              <PageVisual
                src={VISUALS.authCollaboration}
                alt="Students collaborating on campus"
                className="h-full min-h-[440px] w-full"
                imgClassName="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 to-indigo-900/90 dark:from-slate-950/95 dark:to-indigo-950/90" />
            <div className="relative p-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/90">
                College Complaint Management System
              </div>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white">
                A premium ticketing workflow for campus support.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                Login to access your dashboard, submit complaints, and track status using Ticket ID.
              </p>

              <div className="mt-10 grid gap-3">
                {[
                  "Secure sign-in with your campus account",
                  "Clear ticket timeline so you always know what happens next",
                  "Administrators can review and update complaints in one place"
                ].map((t) => (
                  <div
                    key={t}
                    className="rounded-2xl border border-white/15 bg-white/10 p-4 text-sm font-semibold text-white/90 shadow-glass-inner backdrop-blur"
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <Card className="p-6 sm:p-8">
            <div className="text-sm font-semibold text-slate-900 dark:text-white">Welcome back</div>
            <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Login to continue to your dashboard.
            </div>

            {error && (
              <div className="mt-5 rounded-2xl border border-rose-200/60 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-200">
                {error}
              </div>
            )}

            <form className="mt-6 space-y-4" onSubmit={onSubmit}>
              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Email
                </label>
                <div className="relative mt-2">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    type="email"
                    placeholder="you@college.edu"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="pl-11"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Password
                </label>
                <div className="relative mt-2">
                  <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="pl-11"
                    autoComplete="current-password"
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Signing in..." : "Login"}
              </Button>
            </form>

            <div className="mt-6 text-sm text-slate-600 dark:text-slate-300">
              New user?{" "}
              <Link className="font-semibold text-slate-900 hover:underline dark:text-white" to="/register">
                Create account
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
