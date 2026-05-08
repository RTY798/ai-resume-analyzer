"use client";

import { useState } from "react";
import { MessageSquare, ChevronDown } from "lucide-react";
import type { InterviewQuestion } from "@/lib/types";

interface InterviewQuestionsProps {
  questions: InterviewQuestion[];
}

const categoryConfig: Record<string, { label: string; class: string }> = {
  technical: { label: "技术", class: "bg-purple-50 text-purple-700 border-purple-200" },
  behavioral: { label: "行为", class: "bg-blue-50 text-blue-700 border-blue-200" },
  project_deep_dive: { label: "项目", class: "bg-green-50 text-green-700 border-green-200" },
  resume_spot: { label: "简历", class: "bg-orange-50 text-orange-700 border-orange-200" },
};

export default function InterviewQuestions({
  questions,
}: InterviewQuestionsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (questions.length === 0) return null;

  return (
    <div className="animate-fade-in-up">
      <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
        <MessageSquare className="w-4 h-4 text-[var(--primary)]" />
        可能的面试问题
      </h3>
      <div className="space-y-2">
        {questions.map((q, i) => {
          const cfg = categoryConfig[q.category];
          return (
            <div
              key={i}
              className="border border-[var(--border)] rounded-xl overflow-hidden transition-all duration-200 hover:shadow-sm"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50/50 transition-colors"
              >
                <span className="text-sm font-medium pr-4 leading-relaxed">
                  {q.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-[var(--text-tertiary)] transition-transform duration-200 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="px-4 pb-4 border-t border-[var(--border)] pt-3">
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-3">
                    {q.rationale}
                  </p>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-md border font-medium inline-block ${cfg.class}`}
                  >
                    {cfg.label}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
