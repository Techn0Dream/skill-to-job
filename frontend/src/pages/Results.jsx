import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Briefcase, Target, BarChart3, BookOpen, Map,
  AlertTriangle, Wrench, MessageSquare, XCircle,
  Rocket, CheckCircle, ArrowLeft, RotateCw, Download
} from "lucide-react";

import JobMatchCard from "../components/JobMatchCard";
import ReadinessGauge from "../components/ReadinessGauge";
import GapMeter from "../components/GapMeter";
import SkillGapList from "../components/SkillGapList";
import RoadmapTimeline from "../components/RoadmapTimeline";
import AlertBanner from "../components/AlertBanner";
import FixPlanList from "../components/FixPlanList";
import InterviewCard from "../components/InterviewCard";
import RejectionCard from "../components/RejectionCard";
import ActionHero from "../components/ActionHero";
import ApplyBadge from "../components/ApplyBadge";

/* ── Section wrapper ─────────────────────────────────────────────── */
function Section({ icon: Icon, title, subtitle, children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      className={`glass-card rounded-2xl p-6 md:p-7 ${className}`}
      style={{ background: "var(--bg-card)" }}
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="section-icon-wrap">
          <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
        </div>
        <div>
          <h2 className="text-base font-bold" style={{ color: "var(--text-primary)" }}>
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {children}
    </motion.div>
  );
}

/* ── Aggregate missing skills across all results ─────────────────── */
function aggregateMissingSkills(results) {
  const all = [];
  for (const r of results) {
    if (Array.isArray(r.missing_skills)) {
      for (const s of r.missing_skills) {
        if (!all.includes(s)) all.push(s);
      }
    }
  }
  return all;
}

/* ── Aggregate alerts ────────────────────────────────────────────── */
function aggregateAlerts(results) {
  const all = [];
  for (const r of results) {
    if (Array.isArray(r.alerts)) {
      for (const a of r.alerts) {
        if (!all.includes(a)) all.push(a);
      }
    }
  }
  return all;
}

/* ── Aggregate fix plans ─────────────────────────────────────────── */
function aggregateFixPlan(results) {
  const all = [];
  for (const r of results) {
    if (Array.isArray(r.fix_plan)) {
      for (const f of r.fix_plan) {
        if (!all.includes(f)) all.push(f);
      }
    }
  }
  return all.slice(0, 6);
}

/* ── Best readiness score from results ──────────────────────────── */
function bestReadiness(results) {
  return Math.max(...results.map((r) => r.readiness_score || 0), 0);
}

export default function Results({ data }) {
  const navigate = useNavigate();

  if (!data || !data.results?.length) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex h-20 w-20 items-center justify-center rounded-3xl"
          style={{ background: "rgba(99,102,241,0.1)" }}
        >
          <BarChart3 className="h-10 w-10 text-brand-500" />
        </motion.div>
        <div className="text-center">
          <h2 className="mb-2 text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
            No results yet
          </h2>
          <p className="mb-6 text-sm" style={{ color: "var(--text-secondary)" }}>
            Analyze your skills and resume to see your career intelligence report.
          </p>
          <button onClick={() => navigate("/")} className="btn-primary">
            <ArrowLeft className="h-4 w-4" />
            Start Analysis
          </button>
        </div>
      </div>
    );
  }

  const { results, input } = data;
  const top = results[0];

  // Derived data
  const allMissingSkills = aggregateMissingSkills(results);
  const allAlerts = aggregateAlerts(results);
  const fixPlan = aggregateFixPlan(results);
  const readinessScore = bestReadiness(results);
  const confidenceLevel = input?.confidenceLevel ?? 70;
  const confidenceGap = top?.confidence_gap ?? (confidenceLevel - readinessScore);

  // Roadmap from top match
  const roadmapSteps = top?.roadmap || [];

  // Rejection reasons from top match
  const rejectionReasons = top?.rejection_reasons || [];

  // Apply status from top match
  const applyStatus = top?.apply_status || "Not Ready";

  // Next best action from top match
  const nextAction = top?.next_best_action || "";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      {/* ── Header ───────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h1 className="text-2xl font-black md:text-3xl" style={{ color: "var(--text-primary)" }}>
            Your Career Intelligence Report
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
            {results.length} job match{results.length !== 1 ? "es" : ""} found
            {input?.skills ? ` for "${input.skills.slice(0, 50)}${input.skills.length > 50 ? "..." : ""}"` : ""}
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors hover:border-brand-400"
            style={{ borderColor: "var(--border-color)", color: "var(--text-secondary)", background: "var(--bg-card)" }}
          >
            <RotateCw className="h-4 w-4" />
            New Analysis
          </button>
        </div>
      </motion.div>

      {/* ── K. Apply Status Banner ────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-8"
      >
        <ApplyBadge status={applyStatus} />
      </motion.div>

      {/* ── J. Next Best Action ──────────────────────────────────── */}
      {nextAction && (
        <div className="mb-8">
          <ActionHero action={nextAction} />
        </div>
      )}

      {/* ── Main 2-column grid ───────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* ── Left column (2/3) ─────────────────────────────────── */}
        <div className="space-y-6 lg:col-span-2">
          {/* A. Job Matches */}
          <Section icon={Briefcase} title="Job Matches" subtitle={`${results.length} roles matched by AI`}>
            <div className="space-y-4">
              {results.map((job, i) => (
                <JobMatchCard key={i} job={job} index={i} />
              ))}
            </div>
          </Section>

          {/* E. Career Roadmap */}
          <Section
            icon={Map}
            title="Career Roadmap"
            subtitle={`Personalized path to ${top?.job_title || "your goal"}`}
          >
            <RoadmapTimeline
              steps={roadmapSteps}
              targetRole={top?.job_title}
              estimatedWeeks={allMissingSkills.length <= 2 ? 4 : allMissingSkills.length <= 4 ? 8 : 12}
            />
          </Section>

          {/* F. Smart Alerts */}
          <Section icon={AlertTriangle} title="Smart Alerts" subtitle="Urgent issues to address">
            <AlertBanner alerts={allAlerts} />
          </Section>

          {/* G. Fix Plan */}
          <Section icon={Wrench} title="Fix Plan" subtitle="Actionable improvements to make now">
            <FixPlanList fixPlan={fixPlan} />
          </Section>

          {/* H. Interview Practice */}
          <Section icon={MessageSquare} title="Interview Practice" subtitle="Practice question for your top match">
            <InterviewCard
              question={top?.interview_question}
              feedback={top?.interview_feedback}
            />
          </Section>

          {/* I. Rejection Reasons */}
          <Section icon={XCircle} title="Why Recruiters Might Reject You" subtitle="Know before they do">
            <RejectionCard reasons={rejectionReasons} />
          </Section>
        </div>

        {/* ── Right column (1/3) ────────────────────────────────── */}
        <div className="space-y-6">
          {/* B. Career Readiness */}
          <Section icon={Target} title="Career Readiness" subtitle="Overall readiness score">
            <ReadinessGauge score={readinessScore} />
          </Section>

          {/* C. Readiness Gap */}
          <Section icon={BarChart3} title="Confidence vs Readiness" subtitle="How calibrated are you?">
            <GapMeter
              confidenceLevel={confidenceLevel}
              readinessScore={readinessScore}
              confidenceGap={confidenceGap}
            />
          </Section>

          {/* D. Skill Gap Analysis */}
          <Section icon={BookOpen} title="Skill Gap Analysis" subtitle="Skills you need to acquire">
            <SkillGapList missingSkills={allMissingSkills} />
          </Section>

          {/* Summary card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-6"
            style={{ background: "var(--bg-card)" }}
          >
            <h3 className="mb-4 text-sm font-bold" style={{ color: "var(--text-primary)" }}>
              📊 Quick Stats
            </h3>
            <div className="space-y-3">
              {[
                { label: "Top Role", value: top?.job_title || "—", color: "#6366f1" },
                { label: "Best Match", value: `${top?.match_percentage || 0}%`, color: "#22c55e" },
                { label: "Salary Range", value: top?.salary_range || "—", color: "#f97316" },
                { label: "Skill Gaps", value: allMissingSkills.length, color: "#ef4444" },
                { label: "Readiness", value: `${readinessScore}/100`, color: "#8b5cf6" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center justify-between rounded-lg px-3 py-2"
                  style={{ background: "var(--bg-secondary)" }}
                >
                  <span className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                    {stat.label}
                  </span>
                  <span className="text-xs font-bold" style={{ color: stat.color }}>
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom CTA ────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-10 flex flex-col items-center gap-4 text-center"
      >
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          Results are saved locally. Run another analysis any time.
        </p>
        <button onClick={() => navigate("/")} className="btn-primary">
          <RotateCw className="h-4 w-4" />
          Analyze Again
        </button>
      </motion.div>
    </div>
  );
}
