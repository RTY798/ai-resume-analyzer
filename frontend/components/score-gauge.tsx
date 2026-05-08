"use client";

import { useEffect, useState } from "react";

interface ScoreGaugeProps {
  score: number;
}

export default function ScoreGauge({ score }: ScoreGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const radius = 64;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 300);
    return () => clearTimeout(timer);
  }, [score]);

  const progress = animatedScore / 100;
  const offset = circumference * (1 - progress);

  const color =
    score >= 70
      ? "var(--success)"
      : score >= 40
        ? "var(--warning)"
        : "var(--danger)";

  const bgColor =
    score >= 70
      ? "var(--success-bg)"
      : score >= 40
        ? "var(--warning-bg)"
        : "var(--danger-bg)";

  const label =
    score >= 80 ? "非常匹配" : score >= 60 ? "比较匹配" : score >= 40 ? "部分匹配" : "需要提升";

  return (
    <div className="flex flex-col items-center py-4">
      <div className="relative flex items-center justify-center">
        <svg width="156" height="156" className="-rotate-90">
          {/* Background circle */}
          <circle
            cx="78"
            cy="78"
            r={radius}
            fill="none"
            stroke="#f1f5f9"
            strokeWidth="10"
          />
          {/* Score arc */}
          <circle
            cx="78"
            cy="78"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1500 ease-out"
            style={{ transition: "stroke-dashoffset 1.5s ease-out" }}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span
            className="text-4xl font-bold tracking-tight"
            style={{ color }}
          >
            {animatedScore}
          </span>
          <span className="text-[11px] text-[var(--text-tertiary)] -mt-0.5">
            / 100
          </span>
        </div>
      </div>
      <div
        className="mt-4 px-3 py-1 rounded-full text-xs font-medium"
        style={{ background: bgColor, color }}
      >
        {label}
      </div>
    </div>
  );
}
