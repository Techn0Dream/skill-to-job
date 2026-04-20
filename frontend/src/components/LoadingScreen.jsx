import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ progress, message }) {
  return (
    <AnimatePresence>
      <motion.div
        key="loading"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        className="flex flex-col items-center justify-center py-24 px-6"
      >
        {/* Animated Brain / AI Icon */}
        <div className="relative mb-8">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="h-20 w-20 rounded-full border-4 border-brand-200 dark:border-brand-900"
            style={{
              borderTopColor: "#6366f1",
              borderRightColor: "#8b5cf6",
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-3xl">
            <AnimatePresence mode="wait">
              <motion.span
                key={message?.icon}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.3 }}
              >
                {message?.icon || "🤖"}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Status Message */}
        <AnimatePresence mode="wait">
          <motion.p
            key={message?.text}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mb-6 text-lg font-semibold text-brand-600 dark:text-brand-400"
          >
            {message?.text || "Analyzing career profile..."}
          </motion.p>
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="w-full max-w-sm">
          <div className="mb-2 flex justify-between text-xs font-medium" style={{ color: "var(--text-muted)" }}>
            <span>AI Processing</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="progress-bar-bg">
            <motion.div
              className="progress-bar-fill"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Step indicators */}
        <div className="mt-8 flex gap-3">
          {["Resume", "Skills", "Jobs", "Roadmap"].map((step, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className="flex flex-col items-center gap-1"
            >
              <motion.div
                animate={{
                  background:
                    progress > i * 25
                      ? ["#6366f1", "#8b5cf6", "#6366f1"]
                      : "#e2e8f0",
                }}
                transition={{ repeat: Infinity, duration: 2, delay: i * 0.4 }}
                className="h-2 w-2 rounded-full"
              />
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {step}
              </span>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-xs" style={{ color: "var(--text-muted)" }}>
          Powered by GPT-4o · This may take 20–30 seconds
        </p>
      </motion.div>
    </AnimatePresence>
  );
}
