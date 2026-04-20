import { useState, useCallback } from "react";
import { analyzeCareer } from "../api/analyze";

const LOADING_MESSAGES = [
  { text: "Parsing your resume...", icon: "📄" },
  { text: "Analyzing your skills...", icon: "🔍" },
  { text: "Matching job roles with AI...", icon: "🤖" },
  { text: "Evaluating career readiness...", icon: "📊" },
  { text: "Building your roadmap...", icon: "🗺️" },
  { text: "Generating interview questions...", icon: "💬" },
  { text: "Calculating readiness gaps...", icon: "⚡" },
  { text: "Finalizing your career report...", icon: "✨" },
];

export function useAnalysis() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(0);
  const [messageIdx, setMessageIdx] = useState(0);
  const [intervalRef] = useState({ current: null });

  const startProgress = useCallback(() => {
    let step = 0;
    intervalRef.current = setInterval(() => {
      step += 1;
      // Progress climbs to 90%, then stalls waiting for real completion
      setProgress(Math.min(90, step * 8));
      setMessageIdx((i) => (i + 1) % LOADING_MESSAGES.length);
    }, 1200);
  }, []);

  const stopProgress = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setProgress(100);
  }, []);

  const analyze = useCallback(
    async ({ skills, resumeText, confidenceLevel, file }) => {
      setLoading(true);
      setError(null);
      setProgress(5);
      setMessageIdx(0);
      startProgress();

      try {
        const data = await analyzeCareer({ skills, resumeText, confidenceLevel, file });
        stopProgress();
        setLoading(false);
        return data;
      } catch (err) {
        stopProgress();
        setLoading(false);
        setError(err.message || "Something went wrong.");
        throw err;
      }
    },
    [startProgress, stopProgress]
  );

  return {
    analyze,
    loading,
    error,
    progress,
    loadingMessage: LOADING_MESSAGES[messageIdx],
    clearError: () => setError(null),
  };
}
