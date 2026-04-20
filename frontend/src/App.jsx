import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Results from "./pages/Results";
import Navbar from "./components/Navbar";

export default function App() {
  // ── Dark mode ──────────────────────────────────────────────────
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem("careerpilot_dark") === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("careerpilot_dark", darkMode);
  }, [darkMode]);

  // ── Analysis results shared state ─────────────────────────────
  const [analysisData, setAnalysisData] = useState(() => {
    try {
      const saved = localStorage.getItem("careerpilot_results");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleResults = (data) => {
    setAnalysisData(data);
    try {
      localStorage.setItem("careerpilot_results", JSON.stringify(data));
    } catch {}
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <Routes>
          <Route
            path="/"
            element={<Home onResults={handleResults} darkMode={darkMode} />}
          />
          <Route
            path="/results"
            element={<Results data={analysisData} darkMode={darkMode} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
