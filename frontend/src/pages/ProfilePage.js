import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import AppShell from "../layouts/AppShell";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import PageVisual from "../components/PageVisual";
import { VISUALS } from "../constants/visuals";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { Mail, User2, Lock } from "lucide-react";

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setName(user?.name || "");
  }, [user?.name]);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = { name: name.trim() };
      if (password.length > 0) {
        if (password.length < 6) {
          toast.error("Password must be at least 6 characters.");
          return;
        }
        payload.password = password;
      }
      await updateProfile(payload);
      setPassword("");
      toast.success("Profile updated.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell title="Profile" subtitle="Your account details and preferences.">
      <div className="grid gap-4 lg:grid-cols-[1fr,1fr]">
        <Card className="p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl ring-2 ring-slate-200/70 ring-offset-2 ring-offset-white dark:ring-slate-700 dark:ring-offset-slate-950">
                <PageVisual
                  src={VISUALS.profileProfessional}
                  alt=""
                  className="h-20 w-20"
                  imgClassName="object-cover"
                />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">Account</div>
                <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Signed in as <span className="font-semibold text-slate-800 dark:text-slate-100">{user.email}</span>
                </div>
              </div>
            </div>
            <Badge tone={user.role === "admin" ? "Resolved" : "Pending"}>{user.role}</Badge>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200/60 bg-white/70 px-4 py-3 text-sm shadow-sm dark:border-slate-800/60 dark:bg-slate-950/30">
              <Mail className="h-4 w-4 text-slate-500 dark:text-slate-400" />
              <div className="flex-1">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Email</div>
                <div className="mt-1 font-semibold text-slate-900 dark:text-white">{user.email}</div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="overflow-hidden p-0">
          <div className="aspect-[21/9] max-h-36 w-full sm:max-h-40">
            <PageVisual
              src={VISUALS.campusAmbient}
              alt=""
              className="h-full w-full"
              imgClassName="object-cover"
            />
          </div>
          <form className="space-y-4 p-6" onSubmit={onSubmit}>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">Edit profile</div>
            <div className="text-sm text-slate-600 dark:text-slate-300">
              Update your display name or set a new password.
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Full name</label>
              <div className="relative mt-2">
                <User2 className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-11"
                  autoComplete="name"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                New password (optional)
              </label>
              <div className="relative mt-2">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-11"
                  placeholder="Leave blank to keep current password"
                  autoComplete="new-password"
                />
              </div>
            </div>

            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save changes"}
            </Button>
          </form>
        </Card>
      </div>
    </AppShell>
  );
};

export default ProfilePage;
