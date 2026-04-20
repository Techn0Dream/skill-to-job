import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, Upload, X, ChevronRight, Star,
  Target, BarChart3, Map, Zap
} from "lucide-react";
import { useAnalysis } from "../hooks/useAnalysis";
import LoadingScreen from "../components/LoadingScreen";

const FEATURES = [
  { icon: Target, title: "Smart Job Matching", desc: "AI matches your skills to real roles" },
  { icon: BarChart3, title: "Readiness Score", desc: "Know exactly where you stand" },
  { icon: Map, title: "Career Roadmap", desc: "Step-by-step path to your dream job" },
  { icon: Zap, title: "Gap Analysis", desc: "Identify and close skill gaps fast" },
];

export default function Home({ onResults }) {
  const navigate = useNavigate();
  const { analyze, loading, error, progress, loadingMessage, clearError } = useAnalysis();

  const [skills, setSkills] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [confidenceLevel, setConfidenceLevel] = useState(70);
  const [file, setFile] = useState(null);
  const [activeTab, setActiveTab] = useState("text"); // "text" | "upload"
  const fileInputRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!skills.trim()) return;
    clearError();

    try {
      const data = await analyze({
        skills,
        resumeText: activeTab === "text" ? resumeText : "",
        confidenceLevel,
        file: activeTab === "upload" ? file : null,
      });
      onResults(data);
      navigate("/results");
    } catch (_) {
      // error already in state
    }
  };

  const handleFile = (e) => {
    const f = e.target.files?.[0];
    if (f) setFile(f);
  };

  const clearFile = () => {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="relative overflow-x-hidden">
      {/* ── Background Blobs ───────────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="blob absolute -left-32 -top-32 h-96 w-96 bg-brand-400 blob-delay-2" />
        <div className="blob absolute right-0 top-40 h-72 w-72 bg-purple-400" />
        <div className="blob absolute bottom-0 left-1/2 h-64 w-64 bg-pink-300 blob-delay-4" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-16">
        {/* ── Hero ───────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
            style={{
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.2)",
              color: "#6366f1",
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Powered by GPT-4o · Career Intelligence
          </motion.div>

          <h1 className="mb-6 text-5xl font-black leading-tight tracking-tight md:text-6xl lg:text-7xl">
            <span style={{ color: "var(--text-primary)" }}>Find Your</span>
            <br />
            <span className="gradient-text">Dream Career</span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Paste your skills and resume → get AI-powered job matches, readiness scores,
            skill gap analysis, and a personalized roadmap in seconds.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-3">
            {FEATURES.map(({ icon: Icon, title }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-secondary)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <Icon className="h-3.5 w-3.5 text-brand-500" />
                {title}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Form Card ──────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="glass-card rounded-3xl p-8"
              style={{ background: "var(--bg-card)" }}
            >
              <LoadingScreen progress={progress} message={loadingMessage} />
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-3xl p-8 md:p-10"
              style={{ background: "var(--bg-card)" }}
            >
              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Error */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3 rounded-xl p-4"
                    style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}
                  >
                    <span className="text-lg">❌</span>
                    <div>
                      <p className="text-sm font-semibold text-red-600 dark:text-red-400">Analysis Failed</p>
                      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{error}</p>
                    </div>
                    <button type="button" onClick={clearError} className="ml-auto text-red-400 hover:text-red-600">
                      <X className="h-4 w-4" />
                    </button>
                  </motion.div>
                )}

                {/* Skills Input */}
                <div>
                  <label className="mb-2 block text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                    Your Skills <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    className="input-field min-h-[90px] resize-none"
                    placeholder="e.g. Python, React, Machine Learning, SQL, Git, Docker, AWS..."
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    required
                  />
                  <p className="mt-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
                    Separate skills with commas. Be specific and include all tools/technologies you know.
                  </p>
                </div>

                {/* Resume — tabs */}
                <div>
                  <label className="mb-2 block text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                    Resume <span className="text-xs font-normal" style={{ color: "var(--text-muted)" }}>(optional but recommended)</span>
                  </label>

                  {/* Tab switcher */}
                  <div className="mb-3 flex rounded-xl p-1" style={{ background: "var(--bg-secondary)" }}>
                    {[
                      { id: "text", label: "Paste Text" },
                      { id: "upload", label: "Upload PDF" },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className="flex-1 rounded-lg py-2 text-sm font-semibold transition-all duration-200"
                        style={{
                          background: activeTab === tab.id ? "var(--bg-card)" : "transparent",
                          color: activeTab === tab.id ? "#6366f1" : "var(--text-muted)",
                          boxShadow: activeTab === tab.id ? "var(--shadow-card)" : "none",
                        }}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {activeTab === "text" ? (
                    <textarea
                      className="input-field min-h-[140px] resize-none text-xs leading-relaxed"
                      placeholder="Paste your resume content here (work experience, education, projects, skills)..."
                      value={resumeText}
                      onChange={(e) => setResumeText(e.target.value)}
                    />
                  ) : (
                    <div>
                      {file ? (
                        <div
                          className="flex items-center justify-between rounded-xl p-4"
                          style={{ background: "rgba(99,102,241,0.08)", border: "1px dashed rgba(99,102,241,0.3)" }}
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-xl">📄</span>
                            <span className="text-sm font-semibold" style={{ color: "#6366f1" }}>
                              {file.name}
                            </span>
                          </div>
                          <button type="button" onClick={clearFile} className="rounded-lg p-1 hover:bg-red-50 dark:hover:bg-red-900/20">
                            <X className="h-4 w-4 text-red-500" />
                          </button>
                        </div>
                      ) : (
                        <label
                          className="flex cursor-pointer flex-col items-center gap-3 rounded-xl p-8 transition-all"
                          style={{
                            border: "2px dashed var(--border-color)",
                            background: "var(--bg-secondary)",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#6366f1")}
                          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border-color)")}
                        >
                          <Upload className="h-8 w-8" style={{ color: "#6366f1" }} />
                          <div className="text-center">
                            <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                              Drop your PDF here or click to browse
                            </p>
                            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                              PDF or TXT, max 5MB
                            </p>
                          </div>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf,.txt"
                            className="hidden"
                            onChange={handleFile}
                          />
                        </label>
                      )}
                    </div>
                  )}
                </div>

                {/* Confidence Slider */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <label className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                      Self-Confidence Level
                    </label>
                    <div
                      className="flex h-9 w-12 items-center justify-center rounded-xl text-sm font-bold text-white"
                      style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}
                    >
                      {confidenceLevel}
                    </div>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={confidenceLevel}
                    onChange={(e) => setConfidenceLevel(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="mt-1.5 flex justify-between text-xs" style={{ color: "var(--text-muted)" }}>
                    <span>Beginner (0)</span>
                    <span>
                      {confidenceLevel < 30 ? "🌱 Just Starting" :
                       confidenceLevel < 55 ? "📚 Learning" :
                       confidenceLevel < 75 ? "💪 Confident" : "🚀 Expert"}
                    </span>
                    <span>Expert (100)</span>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={!skills.trim()}
                  className="btn-primary w-full justify-center py-4 text-base"
                >
                  <Sparkles className="h-5 w-5" />
                  Analyze My Career with AI
                  <ChevronRight className="h-5 w-5" />
                </button>

                <p className="text-center text-xs" style={{ color: "var(--text-muted)" }}>
                  🔒 Your data is processed securely and never stored permanently.
                </p>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Stats Row ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {[
            { value: "GPT-4o", label: "AI Model" },
            { value: "11+", label: "Analysis Sections" },
            { value: "< 30s", label: "Analysis Time" },
            { value: "Free", label: "No Account Needed" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-5 text-center"
              style={{ background: "var(--bg-card)" }}
            >
              <p className="mb-1 text-2xl font-black gradient-text">{stat.value}</p>
              <p className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
