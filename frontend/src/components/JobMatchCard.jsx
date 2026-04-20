import { motion } from "framer-motion";
import { Briefcase, TrendingUp, DollarSign, ChevronRight } from "lucide-react";

function MatchRing({ pct }) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  const color =
    pct >= 80 ? "#22c55e" : pct >= 60 ? "#6366f1" : pct >= 40 ? "#f97316" : "#ef4444";

  return (
    <svg width="72" height="72" viewBox="0 0 72 72">
      <circle cx="36" cy="36" r={r} fill="none" stroke="#e2e8f0" strokeWidth="6" />
      <circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        className="circular-progress match-ring"
      />
      <text
        x="36"
        y="40"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fill={color}
      >
        {pct}%
      </text>
    </svg>
  );
}

export default function JobMatchCard({ job, index }) {
  const pct = job.match_percentage || 0;
  const statusColor =
    pct >= 80 ? "badge-green" : pct >= 60 ? "badge-blue" : pct >= 40 ? "badge-orange" : "badge-red";
  const statusText =
    pct >= 80 ? "Excellent Match" : pct >= 60 ? "Good Match" : pct >= 40 ? "Partial Match" : "Low Match";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="glass-card rounded-2xl p-5 cursor-default"
      style={{ background: "var(--bg-card)" }}
    >
      <div className="flex items-start gap-4">
        {/* Match Ring */}
        <div className="flex-shrink-0">
          <MatchRing pct={pct} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="mb-1 flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-bold truncate" style={{ color: "var(--text-primary)" }}>
              {job.job_title}
            </h3>
            <span className={`badge ${statusColor}`}>{statusText}</span>
          </div>

          {/* Salary */}
          <div className="mb-2 flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
            <DollarSign className="h-3.5 w-3.5" />
            <span>{job.salary_range || "—"}</span>
          </div>

          {/* Reason */}
          <p className="text-xs leading-relaxed mb-3" style={{ color: "var(--text-secondary)" }}>
            {job.reason}
          </p>

          {/* Apply Status */}
          <ApplyStatusTag status={job.apply_status} />
        </div>
      </div>

      {/* Missing Skills */}
      {job.missing_skills?.length > 0 && (
        <div className="mt-4 pt-4 border-t" style={{ borderColor: "var(--border-color)" }}>
          <p className="mb-2 text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
            Missing Skills
          </p>
          <div className="flex flex-wrap gap-1.5">
            {job.missing_skills.slice(0, 5).map((skill) => (
              <span key={skill} className="skill-pill-missing">
                + {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

function ApplyStatusTag({ status }) {
  if (!status) return null;
  const map = {
    Ready: { cls: "badge-green", emoji: "✅" },
    "Almost Ready": { cls: "badge-orange", emoji: "⚡" },
    "Not Ready": { cls: "badge-red", emoji: "⚠️" },
  };
  const cfg = map[status] || { cls: "badge-blue", emoji: "ℹ️" };
  return (
    <span className={`badge ${cfg.cls}`}>
      {cfg.emoji} {status}
    </span>
  );
}
