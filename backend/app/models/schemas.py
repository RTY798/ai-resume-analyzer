from __future__ import annotations

import uuid
from typing import Literal

from pydantic import BaseModel, Field


class SkillItem(BaseModel):
    name: str
    status: Literal["matched", "missing", "partial"]
    importance: Literal["required", "preferred"]
    evidence: str | None = None


class Suggestion(BaseModel):
    category: Literal["content", "format", "keyword", "experience"]
    text: str
    priority: Literal["high", "medium", "low"]


class InterviewQuestion(BaseModel):
    question: str
    category: Literal["technical", "behavioral", "project_deep_dive", "resume_spot"]
    rationale: str


class AnalyzeResponse(BaseModel):
    analysis_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    match_score: int = Field(ge=0, le=100)
    summary: str
    skills_match: list[SkillItem]
    skills_gap: list[SkillItem]
    suggestions: list[Suggestion]
    interview_questions: list[InterviewQuestion]
    resume_text_preview: str = ""
    jd_text_preview: str = ""


class ErrorResponse(BaseModel):
    detail: str
    error_code: str
