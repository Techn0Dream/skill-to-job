import { motion } from "framer-motion";
import { AlertTriangle, Brain } from "lucide-react";

function Bar({ label, value, color, delay }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium" style={{ color: "var(--text-secondary)" }}>
          {label}
        </span>
        <span className="font-bold" style={{ color }}>
          {value}%
        </span>
      </div>
      <div className="progress-bar-bg">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: "0%" }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export default function GapMeter({ confidenceLevel = 70, readinessScore = 50, confidenceGap }) {
  const gap = confidenceGap ?? confidenceLevel - readinessScore;
  const absGap = Math.abs(gap);

  const gapLabel =
    gap > 30 ? "Overconfident" :
    gap > 15 ? "Slightly Overconfident" :
    gap >= -10 ? "Well Calibrated ✅" :
    gap >= -25 ? "Underconfident" : "Significantly Underconfident";

  const gapMessage =
    gap > 30
      ? "You rate yourself significantly higher than your current profile shows. Focus on building real projects to close the gap."
      : gap > 15
      ? "Your confidence is a bit ahead of your current readiness. A few targeted improvements will align them quickly."
      : gap >= -10
      ? "Your self-assessment matches your actual readiness well. You have a realistic view — that's a strength."
      : gap >= -25
      ? "You are more ready than you think! Your profile is stronger than your self-rating suggests."
      : "Your skills are quite strong. Don't let impostor syndrome hold you back from applying.";

  const gapColor =
    gap > 30 ? "#ef4444" : gap > 15 ? "#f97316" : gap >= -10 ? "#22c55e" : "#6366f1";

  return (
    <div className="space-y-5">
      {/* Bars */}
      <Bar label="Self-Confidence" value={confidenceLevel} color="#6366f1" delay={0.1} />
      <Bar label="Actual Readiness" value={readinessScore} color="#22c55e" delay={0.3} />

      {/* Gap indicator */}
      <div
        className="flex items-start gap-3 rounded-xl p-4"
        style={{
          background: `${gapColor}12`,
          border: `1px solid ${gapColor}30`,
        }}
      >
        <Brain className="mt-0.5 h-5 w-5 flex-shrink-0" style={{ color: gapColor }} />
        <div>
          <div className="mb-1 flex items-center gap-2">
            <span className="text-sm font-bold" style={{ color: gapColor }}>
              {gapLabel}
            </span>
            <span
              className="badge text-xs"
              style={{ background: `${gapColor}15`, color: gapColor, border: `1px solid ${gapColor}30` }}
            >
              Gap: {gap > 0 ? "+" : ""}{gap}pts
            </span>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {gapMessage}
          </p>
        </div>
      </div>
    </div>
  );
}
