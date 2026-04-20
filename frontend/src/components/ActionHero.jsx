import { motion } from "framer-motion";
import { ArrowRight, Rocket } from "lucide-react";

export default function ActionHero({ action = "" }) {
  if (!action) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl p-6"
      style={{
        background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)",
      }}
    >
      {/* Background decorations */}
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
      <div className="absolute -bottom-6 right-16 h-20 w-20 rounded-full bg-white/10" />

      <div className="relative flex items-start gap-4">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-white/20">
          <Rocket className="h-6 w-6 text-white" />
        </div>

        <div className="flex-1">
          <p className="mb-1 text-sm font-bold text-white/80 uppercase tracking-wide">
            🎯 Your Next Best Action
          </p>
          <p className="text-base font-bold text-white leading-relaxed">
            {action}
          </p>
        </div>

        <ArrowRight className="mt-1 h-5 w-5 flex-shrink-0 text-white/70" />
      </div>
    </motion.div>
  );
}
