import { motion } from "framer-motion";
import { AlertTriangle, Info, AlertCircle } from "lucide-react";

const ALERT_CONFIG = {
  warning: {
    cls: "alert-warning",
    icon: AlertTriangle,
    iconColor: "#f59e0b",
  },
  danger: {
    cls: "alert-danger",
    icon: AlertCircle,
    iconColor: "#ef4444",
  },
  info: {
    cls: "alert-info",
    icon: Info,
    iconColor: "#6366f1",
  },
};

export default function AlertBanner({ alerts = [] }) {
  if (!alerts.length) {
    return (
      <div className="flex items-center gap-3 rounded-xl p-4" style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)" }}>
        <span className="text-2xl">✅</span>
        <div>
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            No critical alerts
          </p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Your profile looks good overall. Keep building!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {alerts.map((alert, i) => {
        // Support string alerts or object alerts
        const message = typeof alert === "string" ? alert : alert.message || alert;
        const type = typeof alert === "object" ? (alert.type || "info") : "info";
        const cfg = ALERT_CONFIG[type] || ALERT_CONFIG.info;
        const IconComp = cfg.icon;

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`flex items-start gap-3 rounded-xl p-4 ${cfg.cls}`}
          >
            <IconComp
              className="mt-0.5 h-4 w-4 flex-shrink-0"
              style={{ color: cfg.iconColor }}
            />
            <p className="text-sm leading-relaxed font-medium">{message}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
