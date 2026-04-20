import { Link, useLocation } from "react-router-dom";
import { Moon, Sun, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar({ darkMode, setDarkMode }) {
  const { pathname } = useLocation();

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50"
      style={{
        background: darkMode
          ? "rgba(10,15,30,0.85)"
          : "rgba(255,255,255,0.85)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid var(--border-color)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 shadow-lg shadow-brand-500/30">
            <Zap className="h-5 w-5 text-white" fill="white" />
          </div>
          <span className="text-xl font-bold gradient-text">CareerPilot AI</span>
        </Link>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" current={pathname === "/"}>
            Home
          </NavLink>
          <NavLink to="/results" current={pathname === "/results"}>
            Results
          </NavLink>
        </nav>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-200 hover:scale-105"
          style={{ borderColor: "var(--border-color)", background: "var(--bg-card)" }}
          title="Toggle dark mode"
        >
          {darkMode ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-brand-600" />
          )}
        </button>
      </div>
    </motion.header>
  );
}

function NavLink({ to, current, children }) {
  return (
    <Link
      to={to}
      className={`text-sm font-medium transition-colors duration-200 ${
        current
          ? "text-brand-600 dark:text-brand-400"
          : "hover:text-brand-600 dark:hover:text-brand-400"
      }`}
      style={{ color: current ? undefined : "var(--text-secondary)" }}
    >
      {children}
    </Link>
  );
}
