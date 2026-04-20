from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from typing import Optional
import os
import time

# Internal Modules
from schemas import (
    SkillMatchRequest,
    FullAnalysisRequest,
    InterviewRequest,
    MatchResponse
)
from config import JOBS_DATA
from engine import (
    tokenize_skills,
    match_jobs,
    analyze_resume_text,
    compute_career_readiness,
    generate_roadmap,
    get_rejection_reasons,
    get_interview_question
)

# ─────────────────────────────────────────────
# APP SETUP
# ─────────────────────────────────────────────
app = FastAPI(
    title="CareerPilot AI — Career Intelligence Platform",
    description="Analyze your skills and resume. Get job matches, readiness gap, career roadmap, ATS score, and interview prep.",
    version="2.0.0"
)

# ─────────────────────────────────────────────
# CORS SECURITY CONFIGURATION
# ─────────────────────────────────────────────
origins = [
    "http://localhost:3001",      # Local development frontend
    "http://127.0.0.1:3001",     # Alternative local address
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve frontend
_STATIC_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "static")
if os.path.isdir(_STATIC_DIR):
    app.mount("/static", StaticFiles(directory=_STATIC_DIR), name="static")

@app.get("/app", include_in_schema=False)
def serve_frontend():
    return FileResponse(os.path.join(_STATIC_DIR, "index.html"))


# ─────────────────────────────────────────────
# API ROUTES
# ─────────────────────────────────────────────

@app.get("/")
def root():
    return {
        "message": "CareerPilot AI — Career Intelligence Platform v2.0",
        "endpoints": {
            "match": "POST /match — Job matching",
            "analyze": "POST /analyze — Full analysis (resume + readiness + roadmap + alerts)",
            "interview": "POST /interview — Get interview question + evaluate answer",
            "jobs": "GET /jobs",
            "health": "GET /health"
        }
    }

@app.get("/health")
def health_check():
    return {"status": "ok", "jobs_loaded": len(JOBS_DATA), "version": "2.0.0"}


@app.post("/match", response_model=MatchResponse)
def match_skills(request: SkillMatchRequest):
    """Original matching endpoint — unchanged."""
    start = time.time()
    if not request.skills.strip():
        raise HTTPException(status_code=400, detail="Please provide at least one skill.")
    user_skills = tokenize_skills(request.skills)
    if not user_skills:
        raise HTTPException(status_code=400, detail="No valid skills found.")
    top_n = max(1, min(request.top_n or 10, 20))
    min_score = max(0, min(request.min_score or 15.0, 100))
    matched = match_jobs(user_skills, top_n=top_n, min_score=min_score)
    return MatchResponse(
        user_skills=user_skills,
        total_jobs_scanned=len(JOBS_DATA),
        total_matches_found=len(matched),
        results=matched,
        processing_time_ms=round((time.time() - start) * 1000, 2)
    )


@app.post("/analyze")
def full_analysis(request: FullAnalysisRequest):
    """
    Full CareerPilot AI analysis
    """
    start = time.time()

    if not request.skills.strip():
        raise HTTPException(status_code=400, detail="Please provide at least one skill.")

    user_skills = tokenize_skills(request.skills)
    if not user_skills:
        raise HTTPException(status_code=400, detail="No valid skills found.")

    # Clamp confidence
    confidence = max(0, min(100, request.self_confidence or 70))

    # 1. Job matching
    top_n = max(1, min(request.top_n or 8, 20))
    min_score = max(0, min(request.min_score or 15.0, 100))
    matched_jobs = match_jobs(user_skills, top_n=top_n, min_score=min_score)

    # 2. Resume analysis
    if request.resume_text and request.resume_text.strip():
        resume_analysis = analyze_resume_text(request.resume_text.strip(), user_skills)
    else:
        base = min(60, len(user_skills) * 8)
        resume_analysis = {
            "resume_score": base,
            "ats_score": base - 10,
            "grade": "C" if base < 65 else "B",
            "grade_label": "Estimated (no resume)" ,
            "word_count": 0,
            "issues": ["No resume text provided — score is estimated from skills only"],
            "suggestions": ["Paste your resume text to get a detailed score and ATS analysis"],
            "ats_issues": [],
            "has_github": False,
            "has_linkedin": False,
            "has_email": False,
            "achievement_count": 0,
            "ats_keywords_matched": [],
        }

    # 3. Career readiness gap
    readiness = compute_career_readiness(
        user_skills,
        resume_analysis["resume_score"],
        confidence,
        matched_jobs
    )

    # 4. Missing skills aggregate
    all_missing = []
    for job in matched_jobs[:3]:
        all_missing.extend(job.get("missing_required", []))
    all_missing = list(dict.fromkeys(all_missing))  # deduplicate preserving order

    # 5. Career roadmap
    roadmap = generate_roadmap(user_skills, matched_jobs, all_missing)

    # 6. Rejection reasons
    rejection_reasons = get_rejection_reasons(
        user_skills, resume_analysis["resume_score"], matched_jobs
    )

    # 7. Role comparison (top 2 jobs)
    role_comparison = []
    for job in matched_jobs[:3]:
        verdict = "Best fit" if job == matched_jobs[0] else (
            "Strong alternative" if job["fit_score"] >= matched_jobs[0]["fit_score"] - 15 else "Worth considering"
        )
        role_comparison.append({
            "title": job["title"],
            "fit_score": job["fit_score"],
            "category": job["category"],
            "verdict": verdict,
            "reason": f"You match {job['total_matched']}/{job['total_required']} required skills"
        })

    elapsed = round((time.time() - start) * 1000, 2)

    return {
        "user_skills": user_skills,
        "total_jobs_scanned": len(JOBS_DATA),
        "total_matches_found": len(matched_jobs),
        "processing_time_ms": elapsed,
        "job_matches": matched_jobs,
        "resume": resume_analysis,
        "readiness": readiness,
        "roadmap": roadmap,
        "rejection_reasons": rejection_reasons,
        "role_comparison": role_comparison,
        "summary": {
            "top_role": matched_jobs[0]["title"] if matched_jobs else "No matches",
            "top_fit": matched_jobs[0]["fit_score"] if matched_jobs else 0,
            "resume_score": resume_analysis["resume_score"],
            "ats_score": resume_analysis["ats_score"],
            "actual_readiness": readiness["actual_readiness"],
            "self_confidence": confidence,
            "gap": readiness["gap"],
            "apply_status": readiness["apply_status"],
            "apply_label": readiness["apply_label"],
            "next_action": readiness["next_best_action"],
            "total_alerts": len(readiness["alerts"]),
        }
    }


@app.post("/interview")
def interview_practice(request: InterviewRequest):
    """Get an interview question for a category. Optionally submit answer for AI feedback."""
    if not request.category.strip():
        raise HTTPException(status_code=400, detail="Please provide a job category.")
    result = get_interview_question(request.category, request.user_answer or "")
    return result


@app.get("/jobs")
def get_all_jobs(category: Optional[str] = None):
    if category:
        filtered = [j for j in JOBS_DATA if j["category"].lower() == category.lower()]
        return {"total": len(filtered), "jobs": filtered}
    return {"total": len(JOBS_DATA), "jobs": JOBS_DATA}

@app.get("/jobs/{job_id}")
def get_job(job_id: int):
    job = next((j for j in JOBS_DATA if j["id"] == job_id), None)
    if not job:
        raise HTTPException(status_code=404, detail=f"Job {job_id} not found.")
    return job

@app.get("/categories")
def get_categories():
    cats = sorted(set(j["category"] for j in JOBS_DATA))
    return {"total": len(cats), "categories": cats}

@app.get("/skills")
def get_all_skills():
    all_skills = set()
    for job in JOBS_DATA:
        all_skills.update(job["required_skills"])
        all_skills.update(job.get("nice_to_have", []))
    return {"total": len(all_skills), "skills": sorted(all_skills)}

@app.get("/stats")
def get_stats():
    cats = {}
    all_skills = set()
    for job in JOBS_DATA:
        cats[job["category"]] = cats.get(job["category"], 0) + 1
        all_skills.update(job["required_skills"])
    return {
        "total_jobs": len(JOBS_DATA),
        "total_categories": len(cats),
        "total_unique_skills": len(all_skills),
        "jobs_per_category": cats
    }
