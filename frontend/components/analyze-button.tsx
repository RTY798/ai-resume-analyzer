"use client";

import { Loader2, Sparkles } from "lucide-react";

interface AnalyzeButtonProps {
  onClick: () => void;
  disabled: boolean;
  loading: boolean;
}

export default function AnalyzeButton({
  onClick,
  disabled,
  loading,
}: AnalyzeButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="btn-primary w-full py-3.5 px-6 flex items-center justify-center gap-2 text-sm tracking-wide"
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          AI 分析中，请稍候...
        </>
      ) : (
        <>
          <Sparkles className="w-4 h-4" />
          开始分析
        </>
      )}
    </button>
  );
}
