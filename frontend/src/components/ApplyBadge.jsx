import { motion } from "framer-motion";

const STATUS_CONFIG = {
  Ready: {
    emoji: "✅",
    label: "Ready to Apply",
    description: "Your profile is strong enough for real applications. Start applying now!",
    color: "#22c55e",
    bg: "rgba(34,197,94,0.08)",
    border: "rgba(34,197,94,0.2)",
    cls: "success-pulse",
  },
  "Almost Ready": {
    emoji: "⚡",
    label: "Almost Ready",
    description: "Close a few skill gaps and strengthen your resume. Apply in 2–4 weeks.",
    color: "#f97316",
    bg: "rgba(249,115,22,0.08)",
    border: "rgba(249,115,22,0.25)",
    cls: "",
  },
  "Not Ready": {
    emoji: "⚠️",
    label: "Not Ready Yet",
    description: "Focus on building projects and completing key courses before applying.",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.08)",
    border: "rgba(239,68,68,0.2)",
    cls: "",
  },
};

export default function ApplyBadge({ status = "Not Ready" }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG["Not Ready"];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`rounded-2xl p-6 text-center ${cfg.cls}`}
      style={{
        background: cfg.bg,
        border: `2px solid ${cfg.border}`,
      }}
    >
      <div className="mb-3 text-5xl">{cfg.emoji}</div>
      <h3 className="mb-2 text-2xl font-black" style={{ color: cfg.color }}>
        {cfg.label}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {cfg.description}
      </p>

      {/* Status meter dots */}
      <div className="mt-5 flex items-center justify-center gap-3">
        {["Not Ready", "Almost Ready", "Ready"].map((s) => (
          <div key={s} className="flex flex-col items-center gap-1">
            <motion.div
              animate={s === status ? { scale: [1, 1.3, 1] } : {}}
              transition={{ repeat: Infinity, duration: 2 }}
              className="h-3 w-3 rounded-full"
              style={{
                background:
                  s === status
                    ? cfg.color
                    : "var(--border-color)",
              }}
            />
            <span className="text-xs" style={{ color: s === status ? cfg.color : "var(--text-muted)" }}>
              {s}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
