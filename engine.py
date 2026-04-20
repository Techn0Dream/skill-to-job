import re
import random
from typing import List

from config import (
    SKILL_ALIASES,
    ATS_KEYWORDS_BY_CATEGORY,
    ROADMAP_TEMPLATES,
    INTERVIEW_BANK,
    GENERIC_INTERVIEW_QUESTIONS,
    JOBS_DATA
)

# ─────────────────────────────────────────────
# HELPERS
# ─────────────────────────────────────────────

def normalize_skill(skill: str) -> str:
    skill = skill.strip().lower()
    return SKILL_ALIASES.get(skill, skill)

def tokenize_skills(skills_input: str) -> List[str]:
    if "," in skills_input:
        raw = [s.strip() for s in skills_input.split(",")]
    else:
        raw = [s.strip() for s in skills_input.split()]
    normalized = [normalize_skill(s) for s in raw if s]
    return list(set(normalized))

def compute_match_score(user_skills: List[str], job: dict) -> dict:
    required = [s.lower() for s in job["required_skills"]]
    nice = [s.lower() for s in job.get("nice_to_have", [])]
    user = [s.lower() for s in user_skills]

    def skill_matches(us, js):
        return us == js or us in js or js in us

    matched_required = [r for r in required if any(skill_matches(u, r) for u in user)]
    missing_required = [r for r in required if r not in matched_required]
    matched_nice = [n for n in nice if any(skill_matches(u, n) for u in user)]
    missing_nice = [n for n in nice if n not in matched_nice]

    required_score = (len(matched_required) / len(required) * 80) if required else 0
    nice_score = (len(matched_nice) / len(nice) * 20) if nice else 0
    total_score = round(required_score + nice_score, 1)

    if total_score >= 80:
        confidence = "Excellent Match"; confidence_color = "green"
    elif total_score >= 60:
        confidence = "Good Match"; confidence_color = "blue"
    elif total_score >= 40:
        confidence = "Partial Match"; confidence_color = "orange"
    else:
        confidence = "Low Match"; confidence_color = "red"

    return {
        "score": total_score,
        "matched_required": matched_required,
        "missing_required": missing_required,
        "matched_nice": matched_nice,
        "missing_nice": missing_nice,
        "confidence": confidence,
        "confidence_color": confidence_color,
    }

def match_jobs(user_skills, top_n=10, min_score=15.0):
    results = []
    for job in JOBS_DATA:
        match = compute_match_score(user_skills, job)
        if match["score"] < min_score:
            continue
        courses = sorted(job.get("courses", []), key=lambda c: (0 if c.get("free") else 1))
        results.append({
            "id": job["id"],
            "title": job["title"],
            "category": job["category"],
            "description": job.get("description", ""),
            "avg_salary": job.get("avg_salary", ""),
            "salary_range": job.get("avg_salary", ""),
            "experience_level": job.get("experience_level", ""),
            "fit_score": match["score"],
            "confidence": match["confidence"],
            "confidence_color": match["confidence_color"],
            "matched_required": match["matched_required"],
            "missing_required": match["missing_required"],
            "matched_required_skills": match["matched_required"],
            "missing_required_skills": match["missing_required"],
            "matched_nice_skills": match["matched_nice"],
            "missing_nice_skills": match["missing_nice"],
            "courses": courses,
            "total_required": len(job["required_skills"]),
            "total_matched": len(match["matched_required"]),
        })
    results.sort(key=lambda x: x["fit_score"], reverse=True)
    return results[:top_n]


# ─────────────────────────────────────────────
# RESUME ANALYSIS ENGINE
# ─────────────────────────────────────────────

def analyze_resume_text(resume_text: str, user_skills: List[str]) -> dict:
    """
    Analyzes resume text and produces a score, ATS score, issues, and suggestions.
    Pure text analysis — no external API needed.
    """
    text = resume_text.strip()
    text_lower = text.lower()
    words = text_lower.split()
    word_count = len(words)

    issues = []
    suggestions = []
    score = 100  # Start from 100 and deduct

    # ── LENGTH CHECK ──
    if word_count < 150:
        issues.append("Resume is too short — under 150 words")
        suggestions.append("Expand your experience and project descriptions to at least 250 words")
        score -= 15
    elif word_count > 800:
        issues.append("Resume may be too long — over 800 words for a fresher")
        suggestions.append("Trim to the most impactful bullet points; focus on results, not just tasks")
        score -= 5

    # ── MEASURABLE ACHIEVEMENTS ──
    achievement_patterns = [
        r'\d+%', r'increased', r'decreased', r'reduced', r'improved',
        r'achieved', r'built', r'delivered', r'launched', r'led', r'saved',
        r'\dx', r'\d+ users', r'\d+ projects'
    ]
    achievement_count = sum(1 for p in achievement_patterns if re.search(p, text_lower))
    if achievement_count < 2:
        issues.append("No measurable achievements detected (numbers, %, metrics)")
        suggestions.append("Add quantifiable impact — e.g. 'Improved load time by 40%' or 'Built app used by 200+ users'")
        score -= 20
    elif achievement_count < 4:
        suggestions.append("Add more numbers and metrics to your achievements — aim for at least 4 measurable points")
        score -= 8

    # ── CONTACT INFORMATION ──
    has_email = bool(re.search(r'[\w.+-]+@[\w-]+\.\w+', text))
    has_phone = bool(re.search(r'[\+\(]?\d[\d\s\-\(\)]{8,}', text))
    has_linkedin = 'linkedin' in text_lower
    has_github = 'github' in text_lower

    if not has_email:
        issues.append("Email address not found in resume")
        suggestions.append("Always include your email address at the top of your resume")
        score -= 10
    if not has_github:
        issues.append("GitHub profile not mentioned")
        suggestions.append("Add your GitHub profile link — it shows practical work to recruiters and ATS systems")
        score -= 8
    if not has_linkedin:
        suggestions.append("Add your LinkedIn profile URL to increase ATS visibility")
        score -= 5

    # ── EDUCATION SECTION ──
    education_keywords = ['education', 'university', 'college', 'degree', 'b.tech', 'btech',
                          'bachelor', 'master', 'mtech', 'm.tech', 'gpa', 'cgpa', '10th', '12th']
    has_education = any(kw in text_lower for kw in education_keywords)
    if not has_education:
        issues.append("Education section is missing or unclear")
        suggestions.append("Add your education section with degree, institution, year, and CGPA")
        score -= 10

    # ── PROJECTS SECTION ──
    project_keywords = ['project', 'built', 'developed', 'created', 'implemented', 'designed']
    project_count = sum(1 for kw in project_keywords if kw in text_lower)
    if project_count < 2:
        issues.append("Projects section is weak or missing")
        suggestions.append("Add at least 2-3 real projects with tech stack, what you built, and the outcome")
        score -= 15

    # ── SKILLS MENTIONED ──
    skill_mentions = sum(1 for s in user_skills if s in text_lower)
    if len(user_skills) > 0 and skill_mentions < len(user_skills) * 0.5:
        issues.append("Your entered skills are not clearly listed in the resume")
        suggestions.append("Add a dedicated Skills section that explicitly lists all your technical skills")
        score -= 10

    # ── ACTION VERBS ──
    action_verbs = ['developed', 'built', 'designed', 'implemented', 'created', 'led',
                    'managed', 'analyzed', 'optimized', 'automated', 'deployed', 'integrated']
    verb_count = sum(1 for v in action_verbs if v in text_lower)
    if verb_count < 3:
        issues.append("Weak action verbs — resume reads passively")
        suggestions.append("Start bullet points with strong verbs: Developed, Built, Optimized, Automated, Deployed")
        score -= 8

    # ── ATS SCORE ──
    # Check which ATS keywords from all categories appear in resume
    all_ats_keywords = []
    for cat_keywords in ATS_KEYWORDS_BY_CATEGORY.values():
        all_ats_keywords.extend(cat_keywords)
    all_ats_keywords = list(set(all_ats_keywords))

    ats_matched = [kw for kw in all_ats_keywords if kw in text_lower]
    ats_score = min(100, round(len(ats_matched) / max(len(all_ats_keywords), 1) * 200))

    # Add skill-based ATS boost
    skill_ats_boost = min(30, len(skill_mentions) * 5)
    ats_score = min(100, ats_score + skill_ats_boost)

    # ATS issues
    ats_issues = []
    if ats_score < 50:
        ats_issues.append("Low keyword density — ATS may filter this resume out before a human reads it")
        suggestions.append("Include role-specific keywords from job descriptions you're targeting")
    if not any(kw in text_lower for kw in ['python', 'java', 'javascript', 'sql', 'react', 'html']):
        ats_issues.append("No commonly expected technical keywords found")

    # Final score floor
    score = max(20, min(100, score))
    ats_score = max(10, min(100, ats_score))

    # Grade
    if score >= 80:
        grade = "A"
        grade_label = "Strong Resume"
    elif score >= 65:
        grade = "B"
        grade_label = "Good Resume"
    elif score >= 50:
        grade = "C"
        grade_label = "Needs Work"
    else:
        grade = "D"
        grade_label = "Weak Resume"

    return {
        "resume_score": score,
        "ats_score": ats_score,
        "grade": grade,
        "grade_label": grade_label,
        "word_count": word_count,
        "issues": issues,
        "suggestions": suggestions,
        "ats_issues": ats_issues,
        "has_github": has_github,
        "has_linkedin": has_linkedin,
        "has_email": has_email,
        "achievement_count": achievement_count,
        "ats_keywords_matched": ats_matched[:10],  # Show top 10
    }


# ─────────────────────────────────────────────
# CAREER READINESS GAP ENGINE
# ─────────────────────────────────────────────

def compute_career_readiness(user_skills: List[str], resume_score: int,
                              self_confidence: int, top_jobs: list) -> dict:
    """
    Computes Career Readiness Gap — the delta between
    how confident the user feels vs how ready they actually are.
    """
    # Actual readiness = weighted combination of best job fit + resume quality
    if top_jobs:
        best_fit = top_jobs[0]["fit_score"]
        avg_top3 = sum(j["fit_score"] for j in top_jobs[:3]) / min(3, len(top_jobs))
    else:
        best_fit = 0
        avg_top3 = 0

    # Actual readiness formula: 50% from job match, 30% from resume, 20% from skills count
    skills_bonus = min(20, len(user_skills) * 2)
    actual_readiness = round(
        best_fit * 0.50 +
        resume_score * 0.30 +
        skills_bonus
    )
    actual_readiness = max(5, min(99, actual_readiness))

    gap = self_confidence - actual_readiness

    # Gap interpretation
    if gap > 30:
        gap_label = "Overconfident"
        gap_message = "You rate yourself significantly higher than your current profile shows. This is common — focus on building real projects to close the gap."
        gap_color = "red"
    elif gap > 15:
        gap_label = "Slightly Overconfident"
        gap_message = "Your confidence is a bit ahead of your current readiness. A few targeted improvements will align them quickly."
        gap_color = "orange"
    elif gap >= -10:
        gap_label = "Well Calibrated"
        gap_message = "Your self-assessment matches your actual readiness well. You have a realistic view of your current position — that's a strength."
        gap_color = "green"
    elif gap >= -25:
        gap_label = "Underconfident"
        gap_message = "You are more ready than you think! Your profile is stronger than your self-rating suggests. Back yourself more."
        gap_color = "blue"
    else:
        gap_label = "Significantly Underconfident"
        gap_message = "Your skills and resume are actually quite strong. Don't let impostor syndrome hold you back from applying."
        gap_color = "teal"

    # Apply readiness status
    if actual_readiness >= 75:
        apply_status = "ready"
        apply_label = "✅ Ready to Apply"
        apply_message = "Your profile is strong enough for real applications. Start applying now."
    elif actual_readiness >= 55:
        apply_status = "almost"
        apply_label = "⚡ Almost Ready"
        apply_message = "Close a few skill gaps and strengthen your resume, then apply in 2-4 weeks."
    elif actual_readiness >= 35:
        apply_status = "not_yet"
        apply_label = "⚠️ Not Quite Ready"
        apply_message = "Focus on building 1-2 projects and completing key courses before applying."
    else:
        apply_status = "early"
        apply_label = "🔴 Too Early to Apply"
        apply_message = "Build foundational skills first. Target internships and learning projects for 4-8 weeks."

    # Smart alerts
    alerts = []
    if not top_jobs:
        alerts.append({
            "type": "danger",
            "icon": "🚨",
            "message": "No job matches found. Your skill set is too narrow — add more relevant skills."
        })
    if top_jobs and top_jobs[0]["fit_score"] < 50:
        alerts.append({
            "type": "warning",
            "icon": "⚠️",
            "message": f"Your best job match is only {top_jobs[0]['fit_score']}%. You need more core skills before applying."
        })
    if resume_score < 50:
        alerts.append({
            "type": "danger",
            "icon": "📄",
            "message": "Your resume score is low. A weak resume will get rejected by ATS before any human reads it."
        })
    if gap > 25:
        alerts.append({
            "type": "warning",
            "icon": "🧠",
            "message": "You rate yourself significantly higher than your profile shows. Build more real projects to match your confidence."
        })
    if len(user_skills) < 4:
        alerts.append({
            "type": "info",
            "icon": "💡",
            "message": "You've only listed a few skills. Add all your skills — even soft skills and tools you know partially."
        })

    # Next best action
    missing_skills = []
    if top_jobs:
        for job in top_jobs[:2]:
            missing_skills.extend(job.get("missing_required", []))
    missing_skills = list(set(missing_skills))

    if resume_score < 55:
        next_action = f"Fix your resume first — address the top issues to get your score above 70"
    elif missing_skills:
        top_missing = missing_skills[:2]
        next_action = f"Learn {' and '.join(top_missing)} — these are missing from your top job matches"
    elif top_jobs and top_jobs[0]["fit_score"] < 60:
        next_action = f"Build a project using {top_jobs[0]['title']} skills and add it to your GitHub"
    else:
        next_action = f"Start applying to {top_jobs[0]['title'] if top_jobs else 'junior'} roles — your profile is strong enough"

    return {
        "self_confidence": self_confidence,
        "actual_readiness": actual_readiness,
        "gap": gap,
        "gap_label": gap_label,
        "gap_message": gap_message,
        "gap_color": gap_color,
        "best_job_fit": best_fit,
        "avg_top3_fit": round(avg_top3, 1),
        "apply_status": apply_status,
        "apply_label": apply_label,
        "apply_message": apply_message,
        "alerts": alerts,
        "next_best_action": next_action,
    }


# ─────────────────────────────────────────────
# CAREER ROADMAP ENGINE
# ─────────────────────────────────────────────

def generate_roadmap(user_skills: List[str], top_jobs: list, missing_skills: List[str]) -> dict:
    """Generate personalized step-by-step career roadmap."""
    if not top_jobs:
        return {"steps": [], "target_role": "Unknown", "estimated_weeks": 0}

    top_job = top_jobs[0]
    category = top_job["category"]

    # Get base roadmap for category
    base_steps = ROADMAP_TEMPLATES.get(category, ROADMAP_TEMPLATES["Business"])

    # Personalize: prepend missing critical skills
    personalized_steps = []

    if missing_skills:
        top_missing = missing_skills[:3]
        personalized_steps.append(
            f"Priority: Fill your skill gaps — learn {', '.join(top_missing)}"
        )

    personalized_steps.extend(base_steps)

    # Add project-building step if not there
    if not any("project" in s.lower() for s in personalized_steps):
        personalized_steps.append(f"Build a portfolio project for {top_job['title']} and publish it on GitHub")

    # Estimated timeline
    n_missing = len(missing_skills)
    if n_missing == 0:
        weeks = 2
    elif n_missing <= 2:
        weeks = 4
    elif n_missing <= 4:
        weeks = 8
    else:
        weeks = 12

    return {
        "target_role": top_job["title"],
        "category": category,
        "steps": personalized_steps[:8],  # Max 8 steps
        "estimated_weeks": weeks,
        "current_fit": top_job["fit_score"],
    }


# ─────────────────────────────────────────────
# REJECTION REASON ENGINE
# ─────────────────────────────────────────────

def get_rejection_reasons(user_skills: List[str], resume_score: int,
                           top_jobs: list) -> List[dict]:
    """Simulate why a user might get rejected from their top roles."""
    reasons = []

    if not top_jobs:
        return [{"reason": "No matching jobs found", "severity": "high",
                 "fix": "Broaden your skill set and try again"}]

    top = top_jobs[0]

    # Missing skills rejection
    if top["missing_required"]:
        top_missing = top["missing_required"][:3]
        reasons.append({
            "reason": f"Missing core skills: {', '.join(top_missing)}",
            "severity": "high",
            "fix": f"Learn {top_missing[0]} first — it's listed as required in most {top['category']} roles"
        })

    # Resume rejection
    if resume_score < 60:
        reasons.append({
            "reason": "Resume would be filtered by ATS before a human reads it",
            "severity": "high",
            "fix": "Fix resume score to 70+ by adding keywords, GitHub, and measurable achievements"
        })

    # Fit score rejection
    if top["fit_score"] < 60:
        reasons.append({
            "reason": f"Skill match is only {top['fit_score']}% — below the typical 60% threshold",
            "severity": "medium",
            "fix": "Close 2-3 more skill gaps to reach the 60% minimum threshold"
        })

    # Practical experience rejection
    if len(user_skills) < 5:
        reasons.append({
            "reason": "Skill list is too narrow — appears under-experienced",
            "severity": "medium",
            "fix": "Add more skills and build projects to demonstrate practical application"
        })

    # If no rejections (doing well)
    if not reasons:
        reasons.append({
            "reason": "No major red flags found",
            "severity": "low",
            "fix": "Continue improving your project portfolio and tailor your resume to each application"
        })

    return reasons[:4]  # Max 4 reasons


# ─────────────────────────────────────────────
# INTERVIEW PRACTICE ENGINE
# ─────────────────────────────────────────────

def get_interview_question(category: str, user_answer: str = "") -> dict:
    """Get an interview question and optionally evaluate the user's answer."""
    bank = INTERVIEW_BANK.get(category, GENERIC_INTERVIEW_QUESTIONS)
    question_obj = random.choice(bank)

    result = {
        "question": question_obj["q"],
        "tip": question_obj["tip"],
        "category": category,
        "ideal_keywords": question_obj["ideal_keywords"],
    }

    if user_answer.strip():
        answer_lower = user_answer.lower()
        matched_kw = [kw for kw in question_obj["ideal_keywords"] if kw in answer_lower]
        coverage = len(matched_kw) / max(len(question_obj["ideal_keywords"]), 1)

        if coverage >= 0.6:
            feedback = f"Great answer! You covered the key concepts well ({', '.join(matched_kw)}). {question_obj['tip']}"
            score = round(60 + coverage * 40)
        elif coverage >= 0.3:
            missed = [kw for kw in question_obj["ideal_keywords"] if kw not in answer_lower][:3]
            feedback = f"Good attempt. You touched on some important points but missed: {', '.join(missed)}. {question_obj['tip']}"
            score = round(30 + coverage * 50)
        else:
            all_kw = question_obj["ideal_keywords"][:4]
            feedback = f"Your answer needs more depth. Try to include: {', '.join(all_kw)}. {question_obj['tip']}"
            score = round(10 + coverage * 30)

        result["user_answer"] = user_answer
        result["feedback"] = feedback
        result["answer_score"] = score
        result["matched_keywords"] = matched_kw
        result["coverage_pct"] = round(coverage * 100)

    return result
