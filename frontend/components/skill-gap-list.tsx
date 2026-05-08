"use client";

import { XCircle, AlertTriangle } from "lucide-react";
import type { SkillItem } from "@/lib/types";

interface SkillGapListProps {
  skills: SkillItem[];
}

export default function SkillGapList({ skills }: SkillGapListProps) {
  if (skills.length === 0) return null;

  return (
    <div className="animate-fade-in-up">
      <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
        <AlertTriangle className="w-4 h-4 text-[var(--warning)]" />
        需要提升的技能（{skills.length}）
      </h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <div
            key={i}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border transition-all duration-200 ${
              skill.status === "missing"
                ? "bg-[var(--danger-bg)] text-[var(--danger)] border-red-200"
                : "bg-[var(--warning-bg)] text-[var(--warning)] border-yellow-200"
            }`}
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            {skill.status === "missing" ? (
              <XCircle className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>{skill.name}</span>
            {skill.importance === "required" && (
              <span className="text-[10px] font-medium opacity-60">· 必需</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
