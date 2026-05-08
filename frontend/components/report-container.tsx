"use client";

import ScoreGauge from "./score-gauge";
import SkillMatchList from "./skill-match-list";
import SkillGapList from "./skill-gap-list";
import SuggestionsCard from "./suggestions-card";
import InterviewQuestions from "./interview-questions";
import type { AnalysisResponse } from "@/lib/types";

interface ReportContainerProps {
  data: AnalysisResponse;
}

export default function ReportContainer({ data }: ReportContainerProps) {
  return (
    <div className="space-y-6 stagger">
      {/* Score + Summary */}
      <div className="card p-6 flex flex-col items-center animate-scale-in">
        <ScoreGauge score={data.match_score} />
        <p className="text-sm text-[var(--text-secondary)] text-center mt-4 max-w-lg leading-relaxed">
          {data.summary}
        </p>
      </div>

      {/* Skills */}
      <div className="card p-5 space-y-5">
        <SkillMatchList skills={data.skills_match} />
        <div className="border-t border-[var(--border)]" />
        <SkillGapList skills={data.skills_gap} />
      </div>

      {/* Suggestions */}
      <div className="card p-5">
        <SuggestionsCard suggestions={data.suggestions} />
      </div>

      {/* Interview Questions */}
      <div className="card p-5">
        <InterviewQuestions questions={data.interview_questions} />
      </div>
    </div>
  );
}
