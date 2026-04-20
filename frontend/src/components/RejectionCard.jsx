import { motion } from "framer-motion";
import { XCircle, Wrench } from "lucide-react";

const SEVERITY_CONFIG = {
  high: { color: "#ef4444", bg: "rgba(239,68,68,0.08)", border: "rgba(239,68,68,0.2)", badge: "🔴" },
  medium: { color: "#f97316", bg: "rgba(249,115,22,0.08)", border: "rgba(249,115,22,0.2)", badge: "🟡" },
  low: { color: "#22c55e", bg: "rgba(34,197,94,0.08)", border: "rgba(34,197,94,0.2)", badge: "🟢" },
};

export default function RejectionCard({ reasons = [] }) {
  if (!reasons.length) {
    return (
      <p className="text-sm py-4 text-center" style={{ color: "var(--text-muted)" }}>
        No rejection reasons identified.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {reasons.map((item, i) => {
        const reason = typeof item === "string" ? item : item.reason || item;
        const fix = typeof item === "object" ? item.fix : null;
        const severity = typeof item === "object" ? (item.severity || "medium") : "medium";
        const cfg = SEVERITY_CONFIG[severity] || SEVERITY_CONFIG.medium;

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl p-4 space-y-2"
            style={{
              background: cfg.bg,
              border: `1px solid ${cfg.border}`,
            }}
          >
            <div className="flex items-start gap-2">
              <XCircle className="mt-0.5 h-4 w-4 flex-shrink-0" style={{ color: cfg.color }} />
              <p className="text-sm font-semibold leading-relaxed" style={{ color: "var(--text-primary)" }}>
                {cfg.badge} {reason}
              </p>
            </div>

            {fix && (
              <div className="flex items-start gap-2 pl-6">
                <Wrench className="mt-0.5 h-3 w-3 flex-shrink-0 text-brand-500" />
                <p className="text-xs leading-relaxed font-medium" style={{ color: cfg.color }}>
                  Fix: {fix}
                </p>
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
