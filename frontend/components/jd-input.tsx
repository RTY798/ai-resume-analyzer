"use client";

import { FileText } from "lucide-react";

interface JDInputProps {
  value: string;
  onChange: (value: string) => void;
}

const MAX_JD_CHARS = 5000;

export default function JDInput({ value, onChange }: JDInputProps) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-7 h-7 rounded-lg bg-[var(--primary-bg)] flex items-center justify-center">
          <FileText className="w-4 h-4 text-[var(--primary)]" />
        </div>
        <label className="font-medium text-sm">岗位描述</label>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, MAX_JD_CHARS))}
        placeholder="在此粘贴岗位描述（JD）..."
        className="w-full h-40 resize-none border border-[var(--border)] rounded-xl p-4 text-sm outline-none transition-all duration-200 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-bg)]"
      />
      <div className="flex justify-between items-center mt-2">
        <p className="text-xs text-[var(--text-secondary)]">
          完整粘贴岗位描述可获得更准确的分析
        </p>
        <span className="text-xs text-[var(--text-tertiary)] font-medium">
          {value.length}/{MAX_JD_CHARS}
        </span>
      </div>
    </div>
  );
}
