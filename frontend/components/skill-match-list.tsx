"use client";

import { CheckCircle2 } from "lucide-react";
import type { SkillItem } from "@/lib/types";

interface SkillMatchListProps {
  skills: SkillItem[];
}

export default function SkillMatchList({ skills }: SkillMatchListProps) {
  if (skills.length === 0) return null;

  return (
    <div className="animate-fade-in-up">
      <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
        匹配的技能（{skills.length}）
      </h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="group relative inline-flex items-center gap-1.5 px-3 py-1.5
              bg-[var(--success-bg)] text-[var(--success)] rounded-full text-sm border border-green-200
              transition-all duration-200 hover:shadow-sm"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{skill.name}</span>
            {skill.importance === "required" && (
              <span className="text-[10px] opacity-60 font-medium">· 必需</span>
            )}
            {skill.evidence && (
              <div
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2
                  bg-gray-900 text-white text-xs rounded-xl whitespace-nowrap max-w-[250px]
                  opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 shadow-lg"
              >
                📎 {skill.evidence}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
