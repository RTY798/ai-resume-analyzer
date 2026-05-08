from __future__ import annotations

import json
import logging
import re

from openai import OpenAI, APIError, APIConnectionError, RateLimitError

from app.config import settings

logger = logging.getLogger(__name__)


class DeepSeekClient:
    def __init__(self, api_key: str | None = None):
        self.api_key = api_key or settings.llm_api_key
        self.base_url = settings.llm_base_url
        self.model = settings.llm_model
        self.client = OpenAI(api_key=self.api_key, base_url=self.base_url) if self.api_key else None

    def analyze(self, system_prompt: str, resume_text: str, jd_text: str) -> dict:
        if not self.client:
            msg = "LLM_API_KEY is not configured"
            raise RuntimeError(msg)

        user_message = f"""=== RESUME TEXT ===
{resume_text}

=== JOB DESCRIPTION ===
{jd_text}

=== INSTRUCTIONS ===
Analyze the resume against this job description and return a JSON object with exactly this structure (no extra fields, no markdown formatting):

{{
  "match_score": <integer 0-100>,
  "summary": "<2-3 sentence analysis in the same language as the resume>",
  "skills_match": [
    {{"name": "<skill name>", "status": "matched", "importance": "required|preferred", "evidence": "<quote from resume where this skill appears>"}}
  ],
  "skills_gap": [
    {{"name": "<skill name>", "status": "missing|partial", "importance": "required|preferred", "evidence": null}}
  ],
  "suggestions": [
    {{"category": "content|format|keyword|experience", "text": "<specific, actionable suggestion>", "priority": "high|medium|low"}}
  ],
  "interview_questions": [
    {{"question": "<question text>", "category": "technical|behavioral|project_deep_dive|resume_spot", "rationale": "<why this question is relevant>"}}
  ]
}}"""

        try:
            response = self.client.chat.completions.create(
                model=self.model,
                max_tokens=4096,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_message},
                ],
            )
        except (APIError, APIConnectionError, RateLimitError) as e:
            logger.error("LLM API call failed: %s", e)
            raise

        content = response.choices[0].message.content or ""
        return self._parse_json(content)

    def _parse_json(self, text: str) -> dict:
        """Parse JSON from LLM response, handling markdown code blocks."""
        # Try direct parse first
        try:
            return json.loads(text)
        except json.JSONDecodeError:
            pass

        # Try extracting from markdown code block
        match = re.search(r"```(?:json)?\s*\n?(.*?)\n?```", text, re.DOTALL)
        if match:
            try:
                return json.loads(match.group(1).strip())
            except json.JSONDecodeError:
                pass

        msg = "Failed to parse LLM response as JSON"
        raise RuntimeError(msg)
