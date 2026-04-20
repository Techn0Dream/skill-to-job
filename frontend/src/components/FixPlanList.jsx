import { motion } from "framer-motion";
import { Wrench, ArrowRight } from "lucide-react";

export default function FixPlanList({ fixPlan = [] }) {
  if (!fixPlan.length) {
    return (
      <p className="text-sm py-4 text-center" style={{ color: "var(--text-muted)" }}>
        No fix plan items found.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {fixPlan.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="flex items-start gap-3 rounded-xl p-4"
          style={{
            background: "var(--bg-secondary)",
            border: "1px solid var(--border-color)",
          }}
        >
          <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
            <Wrench className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-primary)" }}>
              {item}
            </p>
          </div>
          <span
            className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", fontSize: "10px" }}
          >
            {i + 1}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
