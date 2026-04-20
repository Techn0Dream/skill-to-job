import { motion } from "framer-motion";
import { XCircle, BookOpen } from "lucide-react";

export default function SkillGapList({ missingSkills = [] }) {
  if (!missingSkills.length) {
    return (
      <div className="flex flex-col items-center gap-3 py-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-900/30">
          <span className="text-2xl">🎉</span>
        </div>
        <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
          No major skill gaps detected!
        </p>
        <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
          You have all the core skills for your top matched role.
        </p>
      </div>
    );
  }

  const getPriority = (i) => (i < 2 ? "High" : i < 4 ? "Medium" : "Low");
  const getPriorityColor = (i) =>
    i < 2 ? "#ef4444" : i < 4 ? "#f97316" : "#6366f1";

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
          {missingSkills.length} skill gap{missingSkills.length !== 1 ? "s" : ""} found
        </span>
      </div>

      {/* Pill grid */}
      <div className="flex flex-wrap gap-2">
        {missingSkills.map((skill, i) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.06 }}
            className="skill-pill-missing flex items-center gap-1"
          >
            <XCircle className="h-3 w-3" />
            {skill}
          </motion.span>
        ))}
      </div>

      {/* Priority list */}
      <div className="mt-4 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
          Learning priority
        </p>
        {missingSkills.slice(0, 5).map((skill, i) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            className="flex items-center justify-between rounded-lg px-3 py-2"
            style={{ background: "var(--bg-secondary)" }}
          >
            <div className="flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5" style={{ color: getPriorityColor(i) }} />
              <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                {skill}
              </span>
            </div>
            <span
              className="badge text-xs"
              style={{
                background: `${getPriorityColor(i)}12`,
                color: getPriorityColor(i),
                border: `1px solid ${getPriorityColor(i)}25`,
              }}
            >
              {getPriority(i)} Priority
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
