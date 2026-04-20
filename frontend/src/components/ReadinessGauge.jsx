import { motion } from "framer-motion";

function CircularGauge({ score }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color =
    score >= 75 ? "#22c55e" : score >= 55 ? "#6366f1" : score >= 35 ? "#f97316" : "#ef4444";
  const label =
    score >= 75 ? "Ready to Apply" : score >= 55 ? "Almost Ready" : score >= 35 ? "Building Up" : "Early Stage";

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <svg width="140" height="140" viewBox="0 0 140 140">
          {/* Background track */}
          <circle cx="70" cy="70" r={r} fill="none" stroke="#e2e8f0" strokeWidth="10" />
          {/* Dark mode track */}
          <circle cx="70" cy="70" r={r} fill="none" stroke="transparent" strokeWidth="10" className="dark:stroke-slate-700" />
          {/* Progress arc */}
          <motion.circle
            cx="70"
            cy="70"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="circular-progress"
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.4 }}
            className="text-3xl font-black"
            style={{ color }}
          >
            {score}
          </motion.span>
          <span className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
            / 100
          </span>
        </div>
      </div>

      <div className="text-center">
        <p className="text-sm font-bold" style={{ color }}>
          {label}
        </p>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
          Career Readiness Score
        </p>
      </div>
    </div>
  );
}

export default function ReadinessGauge({ score = 0 }) {
  const s = Math.min(100, Math.max(0, score));

  const getInsight = () => {
    if (s >= 75) return "Your profile is strong enough for real applications. Start applying now!";
    if (s >= 55) return "Close a few skill gaps and strengthen your resume — apply in 2–4 weeks.";
    if (s >= 35) return "Focus on building 1–2 projects and completing key courses before applying.";
    return "Build foundational skills first. Target internships and learning projects.";
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <CircularGauge score={s} />
      <p className="text-center text-sm leading-relaxed max-w-xs" style={{ color: "var(--text-secondary)" }}>
        {getInsight()}
      </p>

      {/* Progress ticks */}
      <div className="flex gap-2 flex-wrap justify-center">
        {[
          { label: "Early", range: "0-34", active: s < 35 },
          { label: "Building", range: "35-54", active: s >= 35 && s < 55 },
          { label: "Almost", range: "55-74", active: s >= 55 && s < 75 },
          { label: "Ready", range: "75+", active: s >= 75 },
        ].map((tier) => (
          <span
            key={tier.label}
            className={`badge text-xs ${tier.active ? "badge-blue" : ""}`}
            style={
              !tier.active
                ? { background: "var(--bg-secondary)", color: "var(--text-muted)", border: "1px solid var(--border-color)" }
                : {}
            }
          >
            {tier.label} ({tier.range})
          </span>
        ))}
      </div>
    </div>
  );
}
