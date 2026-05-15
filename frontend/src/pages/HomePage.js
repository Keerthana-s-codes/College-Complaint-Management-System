import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import PageVisual from "../components/PageVisual";
import { VISUALS } from "../constants/visuals";

const HomePage = () => {
  const [faqOpen, setFaqOpen] = useState(null);

  const faqs = [
    {
      q: "How do I track my complaint?",
      a: "After you submit a request, you receive a ticket reference. Enter it on the Track page anytime to see the latest status and notes from staff."
    },
    {
      q: "Who can see my complaint?",
      a: "Your submission is linked to your account. Campus staff with admin access can review and update it so issues get resolved."
    },
    {
      q: "How long does resolution take?",
      a: "Timing depends on the issue type and campus workload. Status moves from Pending to In progress and Resolved as staff work through your ticket."
    },
    {
      q: "Can I change my password later?",
      a: "Yes. Sign in, open Profile, and update your password whenever you need to."
    }
  ];

  return (
  <div className="relative overflow-hidden">
    <div className="pointer-events-none absolute inset-0 bg-radial-fade opacity-70" />
    <div
      className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.12] dark:opacity-[0.08]"
      style={{ backgroundImage: `url('${VISUALS.campusAmbient}')` }}
    />

    <section className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/60 bg-white/60 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/40 dark:text-slate-200"
          >
            <Sparkles className="h-4 w-4" />
            Campus complaint desk — built for students & staff
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl"
          >
            Resolve campus issues faster with transparent, ticket-based tracking.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300"
          >
            CCMS helps students submit complaints in seconds, track progress using a unique Ticket ID,
            and gives admins a clean dashboard to manage statuses and insights—end to end.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
            >
              Get started <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/complaints/status"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200/60 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur transition hover:bg-white dark:border-slate-800/60 dark:bg-slate-950/40 dark:text-white dark:hover:bg-slate-900"
            >
              Track a ticket
            </Link>
          </motion.div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              {
                img: VISUALS.featTicket,
                alt: "Desk with notes representing ticket tracking",
                title: "Ticket tracking",
                desc: "Every complaint gets a Ticket ID you can follow from start to finish."
              },
              {
                img: VISUALS.featSecure,
                alt: "Secure digital access",
                title: "Protected accounts",
                desc: "Sign in securely and keep your submissions tied to your profile."
              },
              {
                img: VISUALS.featAdmin,
                alt: "Team collaboration",
                title: "Admin oversight",
                desc: "Staff can review, update status, and close the loop with students."
              },
              {
                img: VISUALS.featWorkflow,
                alt: "Planning and checklist workflow",
                title: "Clear workflow",
                desc: "Submit once, track progress, and see when issues are resolved."
              }
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-slate-200/60 bg-white/60 p-4 shadow-sm backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/40"
              >
                <div className="flex items-start gap-3">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl ring-1 ring-slate-200/70 dark:ring-slate-700/70">
                    <PageVisual
                      src={f.img}
                      alt={f.alt}
                      className="h-14 w-14"
                      imgClassName="object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">{f.title}</div>
                    <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">{f.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="mb-6 overflow-hidden rounded-3xl border border-slate-200/60 shadow-soft ring-1 ring-slate-200/40 dark:border-slate-800/60 dark:ring-slate-800/40">
            <div className="aspect-[4/3] w-full sm:aspect-[16/10]">
              <PageVisual
                src={VISUALS.campusHero}
                alt="College campus and learning environment"
                className="h-full w-full"
                imgClassName="object-cover"
              />
            </div>
            <div className="border-t border-slate-200/60 bg-white/50 px-4 py-3 text-xs font-medium text-slate-600 backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/50 dark:text-slate-300">
              Campus support, streamlined—built for students and administration teams.
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200/60 bg-white/60 p-6 shadow-soft backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/40">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">Live status preview</div>
              <div className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                Online
              </div>
            </div>
            <div className="mt-6 grid gap-4">
              {[
                { title: "Wi‑Fi not working in Block B", status: "In Progress", color: "amber" },
                { title: "Library AC issue", status: "Pending", color: "slate" },
                { title: "Water leakage near lab", status: "Resolved", color: "emerald" }
              ].map((c, idx) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12 + idx * 0.08 }}
                  className="rounded-2xl border border-slate-200/60 bg-white/70 p-4 shadow-sm dark:border-slate-800/60 dark:bg-slate-950/30"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">{c.title}</div>
                      <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Ticket: TKT384928481
                      </div>
                    </div>
                    <div
                      className={
                        "rounded-full px-3 py-1 text-xs font-semibold " +
                        (c.color === "emerald"
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : c.color === "amber"
                            ? "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                            : "bg-slate-500/15 text-slate-700 dark:text-slate-300")
                      }
                    >
                      {c.status}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl" />
        </div>
      </div>
    </section>

    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-slate-200/60 shadow-soft ring-1 ring-slate-200/40 dark:border-slate-800/60 dark:ring-slate-800/40">
          <div className="aspect-[4/3]">
            <PageVisual
              src={VISUALS.studentsGroup}
              alt="Students on campus"
              className="h-full w-full"
              imgClassName="object-cover"
            />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            About this system
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            CCMS gives every complaint a clear ticket reference, keeps students informed as staff work the issue, and helps administrators prioritize what matters on campus—from facilities to academics—without losing requests in email threads or paper forms.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Whether you are reporting a maintenance issue or following up on something urgent, you always know where things stand.
          </p>
        </div>
      </div>
    </section>

    <section id="stats" className="border-y border-slate-200/60 bg-white/40 py-16 backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/30">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { n: "Under a minute", label: "Typical time to submit a ticket" },
          { n: "3 stages", label: "Pending → In progress → Resolved" },
          { n: "24/7 tracking", label: "Look up your ticket whenever you need" },
          { n: "One place", label: "Students & staff share the same source of truth" }
        ].map((s) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="rounded-3xl border border-slate-200/60 bg-white/70 p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950/40"
          >
            <div className="text-xl font-semibold text-slate-900 dark:text-white">{s.n}</div>
            <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>

    <section id="faq" className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
      <h2 className="text-center text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
        Frequently asked questions
      </h2>
      <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-slate-600 dark:text-slate-300">
        Quick answers about submitting complaints and tracking tickets.
      </p>
      <div className="mx-auto mt-10 max-w-3xl space-y-3">
        {faqs.map((item, idx) => (
          <div
            key={item.q}
            className="rounded-2xl border border-slate-200/60 bg-white/70 shadow-sm dark:border-slate-800/60 dark:bg-slate-950/40"
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white"
              onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
            >
              {item.q}
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-slate-500 transition ${faqOpen === idx ? "rotate-180" : ""}`}
              />
            </button>
            {faqOpen === idx && (
              <div className="border-t border-slate-200/60 px-5 pb-4 pt-2 text-sm text-slate-600 dark:border-slate-800/60 dark:text-slate-300">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>

    <section id="contact" className="border-t border-slate-200/60 bg-white/30 py-16 dark:border-slate-800/60 dark:bg-slate-950/20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2 lg:items-center">
        <div className="overflow-hidden rounded-3xl border border-slate-200/60 shadow-soft dark:border-slate-800/60">
          <div className="aspect-[16/10] max-h-72">
            <PageVisual
              src={VISUALS.supportHelpdesk}
              alt="Support team"
              className="h-full w-full"
              imgClassName="object-cover"
            />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Contact the desk</h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            For general campus enquiries outside of ticket submissions, reach the support desk during office hours.
          </p>
          <div className="mt-6 space-y-3 text-sm">
            <div className="font-semibold text-slate-900 dark:text-white">Email</div>
            <a className="text-slate-700 underline hover:text-slate-900 dark:text-slate-200" href="mailto:support@college.edu">
              support@college.edu
            </a>
            <div className="mt-4 font-semibold text-slate-900 dark:text-white">Phone</div>
            <a className="text-slate-700 hover:text-slate-900 dark:text-slate-200" href="tel:+919000000000">
              +91 90000 00000
            </a>
          </div>
          <div className="mt-8">
            <Link
              to="/register"
              className="inline-flex rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-soft hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
            >
              Open an account
            </Link>
          </div>
        </div>
      </div>
    </section>

    <footer className="border-t border-slate-200/60 bg-white/30 backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/20">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">College Complaint Management System</div>
            <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              A streamlined place for student complaints and clear updates from campus staff.
            </div>
          </div>
          <div className="text-sm">
            <div className="font-semibold text-slate-900 dark:text-white">Quick links</div>
            <div className="mt-3 flex flex-col gap-2 text-slate-600 dark:text-slate-300">
              <Link className="hover:text-slate-900 dark:hover:text-white" to="/register">
                Get started
              </Link>
              <Link className="hover:text-slate-900 dark:hover:text-white" to="/login">
                Login
              </Link>
              <Link className="hover:text-slate-900 dark:hover:text-white" to="/complaints/status">
                Track ticket
              </Link>
            </div>
          </div>
          <div className="text-sm">
            <div className="font-semibold text-slate-900 dark:text-white">Contact</div>
            <div className="mt-3 text-slate-600 dark:text-slate-300">
              Email: support@college.edu
              <br />
              Phone: +91 90000 00000
            </div>
          </div>
        </div>

        <div className="mt-10 text-xs text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} CCMS. All rights reserved.
        </div>
      </div>
    </footer>
    </div>
  );
};

export default HomePage;
