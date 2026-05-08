"use client";

import { Lightbulb, ArrowRight } from "lucide-react";
import type { Suggestion } from "@/lib/types";

interface SuggestionsCardProps {
  suggestions: Suggestion[];
}

const priorityConfig: Record<string, { label: string; class: string }> = {
  high: { label: "优先", class: "bg-red-50 text-red-700 border-red-200" },
  medium: { label: "建议", class: "bg-yellow-50 text-yellow-700 border-yellow-200" },
  low: { label: "参考", class: "bg-blue-50 text-blue-700 border-blue-200" },
};

const categoryLabels: Record<string, string> = {
  content: "内容",
  format: "格式",
  keyword: "关键词",
  experience: "经验",
};

export default function SuggestionsCard({
  suggestions,
}: SuggestionsCardProps) {
  if (suggestions.length === 0) return null;

  return (
    <div className="animate-fade-in-up">
      <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
        <Lightbulb className="w-4 h-4 text-yellow-500" />
        优化建议
      </h3>
      <div className="space-y-2.5">
        {suggestions.map((s, i) => {
          const cfg = priorityConfig[s.priority];
          return (
            <div
              key={i}
              className="flex items-start gap-3 p-4 bg-gray-50/70 border border-[var(--border)] rounded-xl hover:bg-gray-50 transition-colors"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <ArrowRight className="w-4 h-4 text-[var(--text-tertiary)] mt-0.5 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm leading-relaxed">{s.text}</p>
                <div className="flex gap-2 mt-2">
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-md border font-medium ${cfg.class}`}
                  >
                    {cfg.label}
                  </span>
                  <span className="text-[11px] text-[var(--text-tertiary)] px-1.5 py-0.5">
                    {categoryLabels[s.category]}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
