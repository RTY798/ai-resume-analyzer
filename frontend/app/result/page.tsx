"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, FileText, Briefcase } from "lucide-react";
import ReportContainer from "@/components/report-container";
import type { AnalysisResponse } from "@/lib/types";

function ResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id");

  const raw = id ? sessionStorage.getItem(`analysis_${id}`) : null;
  let data: AnalysisResponse | null = null;
  if (raw) {
    try {
      data = JSON.parse(raw) as AnalysisResponse;
    } catch {
      // Invalid stored data
    }
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 px-6">
        <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center">
          <FileText className="w-7 h-7 text-[var(--text-tertiary)]" />
        </div>
        <p className="text-[var(--text-secondary)]">未找到分析结果，请重新分析</p>
        <button
          onClick={() => router.push("/")}
          className="btn-primary px-5 py-2.5 text-sm"
        >
          新的分析
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-[var(--card-border)] bg-[var(--card)] shadow-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            新的分析
          </button>
          <h1 className="text-base font-bold tracking-tight flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-gradient-to-br from-[var(--primary)] to-[var(--primary-light)] flex items-center justify-center text-white text-[10px] font-bold">
              AI
            </span>
            分析报告
          </h1>
          <div className="w-20" />
        </div>
      </header>

      {/* Preview Cards */}
      <div className="max-w-3xl mx-auto w-full px-6 pt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="card p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-md bg-[var(--primary-bg)] flex items-center justify-center">
                <FileText className="w-3.5 h-3.5 text-[var(--primary)]" />
              </div>
              <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                简历预览
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-3 font-mono">
              {data.resume_text_preview}
            </p>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-md bg-[var(--primary-bg)] flex items-center justify-center">
                <Briefcase className="w-3.5 h-3.5 text-[var(--primary)]" />
              </div>
              <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                岗位预览
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-3 font-mono">
              {data.jd_text_preview}
            </p>
          </div>
        </div>
      </div>

      {/* Report */}
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 pb-12">
        <ReportContainer data={data} />
      </div>
    </main>
  );
}

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-[var(--text-secondary)]">加载中...</p>
          </div>
        </div>
      }
    >
      <ResultContent />
    </Suspense>
  );
}
