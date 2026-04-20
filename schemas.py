from pydantic import BaseModel, Field
from typing import List, Optional, Any

class SkillMatchRequest(BaseModel):
    skills: str
    top_n: Optional[int] = 10
    min_score: Optional[float] = 15.0

class FullAnalysisRequest(BaseModel):
    skills: str = Field(..., min_length=1, max_length=500)
    resume_text: Optional[str] = Field("", max_length=5000)
    self_confidence: Optional[int] = Field(70, ge=0, le=100)   # User's self-rated confidence 0-100
    top_n: Optional[int] = 8
    min_score: Optional[float] = 15.0

class InterviewRequest(BaseModel):
    category: str
    user_answer: Optional[str] = ""

class MatchResponse(BaseModel):
    user_skills: List[str]
    total_jobs_scanned: int
    total_matches_found: int
    results: List[Any]
    processing_time_ms: float
