import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { Mail, User2, Lock } from "lucide-react";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import PageVisual from "../components/PageVisual";
import { VISUALS } from "../constants/visuals";

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || form.password.length < 6) {
      setError("Enter valid name, email and password (min 6 characters).");
      return;
    }

    try {
      setError("");
      setLoading(true);
      await register(form);
      toast.success("Account created!");
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
      toast.error(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex-1">
      <div className="pointer-events-none absolute inset-0 bg-radial-fade opacity-50" />
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.14] dark:opacity-[0.09]"
        style={{ backgroundImage: `url('${VISUALS.campusAmbient}')` }}
      />
      <div className="mx-auto grid max-w-6xl items-stretch gap-6 px-4 py-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <Card className="p-6 sm:p-8">
            <div className="text-sm font-semibold text-slate-900 dark:text-white">Create your account</div>
            <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Start submitting complaints and tracking tickets instantly.
            </div>

            {error && (
              <div className="mt-5 rounded-2xl border border-rose-200/60 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-200">
                {error}
              </div>
            )}

            <form className="mt-6 space-y-4" onSubmit={onSubmit}>
              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Full name
                </label>
                <div className="relative mt-2">
                  <User2 className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="pl-11"
                    autoComplete="name"
                  />
                </div>
              </div>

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
                    placeholder="Min 6 characters"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="pl-11"
                    autoComplete="new-password"
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Creating..." : "Create account"}
              </Button>
            </form>

            <div className="mt-6 text-sm text-slate-600 dark:text-slate-300">
              Already have an account?{" "}
              <Link className="font-semibold text-slate-900 hover:underline dark:text-white" to="/login">
                Login
              </Link>
            </div>
          </Card>
        </motion.div>

        <Card className="hidden overflow-hidden p-0 lg:block">
          <div className="relative min-h-[440px]">
            <div className="absolute inset-0">
              <PageVisual
                src={VISUALS.studentsGroup}
                alt="Students on campus"
                className="h-full min-h-[440px] w-full"
                imgClassName="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/95 to-slate-900/92 dark:from-indigo-950/95 dark:to-slate-950/92" />
            <div className="relative p-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/90">
                Join your campus workspace
              </div>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white">
                Built like a modern campus support experience.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                Submit complaints, get a Ticket ID instantly, and follow status updates from your dashboard.
              </p>
              <div className="mt-10 grid gap-3">
                {[
                  "Polished interface with light and dark themes",
                  "Responsive layouts for phones, tablets, and desktops",
                  "Administrative tools to manage complaints with clarity"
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
      </div>
    </div>
  );
};

export default RegisterPage;
