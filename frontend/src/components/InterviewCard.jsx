import { motion } from "framer-motion";
import { MessageSquare, Lightbulb } from "lucide-react";

export default function InterviewCard({ question, feedback }) {
  if (!question) {
    return (
      <p className="text-sm py-4 text-center" style={{ color: "var(--text-muted)" }}>
        No interview question generated.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {/* Question */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl p-5"
        style={{
          background: "linear-gradient(135deg, rgba(99,102,241,0.06), rgba(139,92,246,0.06))",
          border: "1px solid rgba(99,102,241,0.15)",
        }}
      >
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/40">
            <MessageSquare className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wide text-brand-600 dark:text-brand-400">
            Interview Question
          </span>
        </div>
        <p className="text-base font-semibold leading-relaxed" style={{ color: "var(--text-primary)" }}>
          "{question}"
        </p>
      </motion.div>

      {/* Feedback / Tip */}
      {feedback && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-start gap-3 rounded-xl p-4"
          style={{
            background: "rgba(245,158,11,0.08)",
            border: "1px solid rgba(245,158,11,0.2)",
          }}
        >
          <Lightbulb className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-500" />
          <div>
            <p className="mb-1 text-xs font-bold text-amber-700 dark:text-amber-400">
              How to Answer
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {feedback}
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
