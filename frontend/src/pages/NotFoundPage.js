import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, SearchX } from "lucide-react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="relative flex-1">
      <div className="pointer-events-none absolute inset-0 bg-radial-fade opacity-50" />
      <div className="mx-auto max-w-3xl px-4 py-16">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <Card className="p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">404</div>
                <div className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                  Page not found
                </div>
                <div className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                  The page you’re trying to open doesn’t exist or was moved.
                </div>
              </div>
              <div className="rounded-2xl bg-slate-900/90 p-3 text-white shadow-sm dark:bg-white dark:text-slate-900">
                <SearchX className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/">
                <Button variant="primary">
                  <ArrowLeft className="h-4 w-4" />
                  Back to home
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="secondary">Go to dashboard</Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

