import { NavLink } from "react-router-dom";
import { LayoutDashboard, Shield, Ticket, User2, PlusCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const linkBase =
  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition";

export default function AppShell({ title, subtitle, children, right }) {
  const { user } = useAuth();

  return (
    <div className="relative flex-1">
      <div className="pointer-events-none absolute inset-0 bg-radial-fade opacity-40" />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[260px,1fr]">
        <aside className="hidden md:block">
          <div className="sticky top-[76px] space-y-4">
            <div className="rounded-3xl border border-slate-200/60 bg-white/60 p-5 shadow-soft backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/40">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                {user?.name || "Account"}
              </div>
              <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{user?.email}</div>
              <div className="mt-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
                Role: {user?.role}
              </div>
            </div>

            <nav className="rounded-3xl border border-slate-200/60 bg-white/60 p-2 shadow-soft backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/40">
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `${linkBase} ${
                    isActive
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                      : "text-slate-700 hover:bg-white dark:text-slate-200 dark:hover:bg-slate-900/50"
                  }`
                }
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </NavLink>
              <NavLink
                to="/complaints/new"
                className={({ isActive }) =>
                  `${linkBase} ${
                    isActive
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                      : "text-slate-700 hover:bg-white dark:text-slate-200 dark:hover:bg-slate-900/50"
                  }`
                }
              >
                <PlusCircle className="h-4 w-4" />
                Submit complaint
              </NavLink>
              <NavLink
                to="/complaints/status"
                className={({ isActive }) =>
                  `${linkBase} ${
                    isActive
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                      : "text-slate-700 hover:bg-white dark:text-slate-200 dark:hover:bg-slate-900/50"
                  }`
                }
              >
                <Ticket className="h-4 w-4" />
                Track ticket
              </NavLink>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `${linkBase} ${
                    isActive
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                      : "text-slate-700 hover:bg-white dark:text-slate-200 dark:hover:bg-slate-900/50"
                  }`
                }
              >
                <User2 className="h-4 w-4" />
                Profile
              </NavLink>
              {user?.role === "admin" && (
                <NavLink
                  to="/admin"
                  className={({ isActive }) =>
                    `${linkBase} ${
                      isActive
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                        : "text-slate-700 hover:bg-white dark:text-slate-200 dark:hover:bg-slate-900/50"
                    }`
                  }
                >
                  <Shield className="h-4 w-4" />
                  Admin panel
                </NavLink>
              )}
            </nav>
          </div>
        </aside>

        <section className="relative">
          <div className="flex flex-col gap-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                  {title}
                </h1>
                {subtitle && (
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{subtitle}</p>
                )}
              </div>
              {right}
            </div>
          </div>

          <div className="mt-6">{children}</div>
        </section>
      </div>
    </div>
  );
}

