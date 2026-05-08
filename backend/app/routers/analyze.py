from __future__ import annotations

import os
import tempfile

from fastapi import APIRouter, File, Form, HTTPException, UploadFile

from app.config import settings
from app.models.schemas import AnalyzeResponse
from app.services.deepseek_client import DeepSeekClient
from app.services.pdf_parser import extract_text
from app.services.prompt_builder import build_system_prompt

router = APIRouter(tags=["analyze"])

ALLOWED_EXTENSIONS = {".pdf"}
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB


@router.post("/api/analyze", response_model=AnalyzeResponse)
async def analyze(
    resume: UploadFile = File(...),
    job_description: str = Form(...),
):
    # --- Validate inputs ---
    ext = os.path.splitext(resume.filename or "")[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail={"error_code": "INVALID_FILE_TYPE", "detail": "Only PDF files are supported"},
        )

    contents = await resume.read()
    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail={"error_code": "FILE_TOO_LARGE", "detail": "File exceeds 10MB limit"},
        )

    if len(job_description) > settings.max_jd_chars:
        raise HTTPException(
            status_code=400,
            detail={
                "error_code": "JD_TOO_LONG",
                "detail": f"Job description exceeds {settings.max_jd_chars} characters",
            },
        )

    # --- Extract text from PDF ---
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
            tmp.write(contents)
            tmp_path = tmp.name

        resume_text = extract_text(tmp_path)
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail={"error_code": "PDF_PARSE_ERROR", "detail": f"Failed to parse PDF: {e}"},
        )
    finally:
        if os.path.exists(tmp_path):
            os.unlink(tmp_path)

    if not resume_text.strip():
        raise HTTPException(
            status_code=400,
            detail={"error_code": "PDF_PARSE_ERROR", "detail": "No text could be extracted from the PDF"},
        )

    # Truncate if too long
    resume_text = resume_text[: settings.max_resume_chars]
    jd_text = job_description[: settings.max_jd_chars]

    # --- Call LLM ---
    try:
        client = DeepSeekClient()
        system_prompt = build_system_prompt()
        result = client.analyze(system_prompt, resume_text, jd_text)
    except RuntimeError as e:
        raise HTTPException(
            status_code=502,
            detail={"error_code": "ANALYSIS_FAILED", "detail": str(e)},
        )

    # --- Build response ---
    return AnalyzeResponse(
        match_score=result.get("match_score", 0),
        summary=result.get("summary", ""),
        skills_match=result.get("skills_match", []),
        skills_gap=result.get("skills_gap", []),
        suggestions=result.get("suggestions", []),
        interview_questions=result.get("interview_questions", []),
        resume_text_preview=resume_text[:300],
        jd_text_preview=jd_text[:300],
    )
