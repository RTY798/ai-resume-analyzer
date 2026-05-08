"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import UploadArea from "@/components/upload-area";
import JDInput from "@/components/jd-input";
import AnalyzeButton from "@/components/analyze-button";
import { analyzeResume, ApiRequestError } from "@/lib/api";

export default function Home() {
  const router = useRouter();
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jdText, setJdText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    if (!resumeFile || !jdText.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const result = await analyzeResume(resumeFile, jdText);
      sessionStorage.setItem(
        `analysis_${result.analysis_id}`,
        JSON.stringify(result)
      );
      router.push(`/result?id=${result.analysis_id}`);
    } catch (e) {
      if (e instanceof ApiRequestError) {
        setError(e.message);
      } else {
        setError("网络连接失败，请检查后端服务是否已启动");
      }
    } finally {
      setLoading(false);
    }
  }, [resumeFile, jdText, router]);

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-[var(--card-border)] bg-[var(--card)] shadow-sm">
        <div className="max-w-3xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--primary-light)] flex items-center justify-center text-white text-sm font-bold">
              AI
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              AI 简历分析助手
            </h1>
          </div>
          <p className="text-[var(--text-secondary)] ml-11">
            上传简历，粘贴岗位描述，AI 智能分析匹配度并给出优化建议
          </p>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-8 space-y-6 animate-fade-in-up">
        <UploadArea file={resumeFile} onFileSelect={setResumeFile} />
        <JDInput value={jdText} onChange={setJdText} />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm animate-scale-in">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
              {error}
            </div>
          </div>
        )}

        <AnalyzeButton
          onClick={handleSubmit}
          disabled={!resumeFile || !jdText.trim() || loading}
          loading={loading}
        />
      </div>
    </main>
  );
}
