import { motion } from "framer-motion";
import { CheckCircle2, Clock } from "lucide-react";

export default function RoadmapTimeline({ steps = [], targetRole = "", estimatedWeeks }) {
  return (
    <div className="space-y-1">
      {targetRole && (
        <div className="mb-5 flex items-center gap-2">
          <span className="text-sm font-semibold" style={{ color: "var(--text-secondary)" }}>
            Target:
          </span>
          <span className="skill-pill text-xs">{targetRole}</span>
          {estimatedWeeks && (
            <span className="flex items-center gap-1 text-xs" style={{ color: "var(--text-muted)" }}>
              <Clock className="h-3 w-3" />
              ~{estimatedWeeks} weeks
            </span>
          )}
        </div>
      )}

      <div className="relative space-y-4">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="roadmap-step"
          >
            {/* Vertical line connector */}
            {i < steps.length - 1 && (
              <div
                className="roadmap-connector"
                style={{ opacity: 0.3 }}
              />
            )}

            {/* Step number */}
            <div className="roadmap-step-number flex-shrink-0 z-10">
              {i + 1}
            </div>

            {/* Step text */}
            <div
              className="flex-1 rounded-xl px-4 py-3 text-sm leading-relaxed"
              style={{
                background: "var(--bg-secondary)",
                color: "var(--text-primary)",
                border: "1px solid var(--border-color)",
              }}
            >
              {step}
            </div>
          </motion.div>
        ))}

        {/* Completion marker */}
        {steps.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: steps.length * 0.1 + 0.2 }}
            className="flex items-center gap-3 pl-1"
          >
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            </div>
            <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              🎯 Apply for {targetRole || "your target role"}!
            </span>
          </motion.div>
        )}
      </div>
    </div>
  );
}
