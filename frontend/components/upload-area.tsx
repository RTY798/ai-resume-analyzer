"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, X } from "lucide-react";

interface UploadAreaProps {
  file: File | null;
  onFileSelect: (file: File | null) => void;
}

export default function UploadArea({ file, onFileSelect }: UploadAreaProps) {
  const onDrop = useCallback(
    (accepted: File[]) => {
      if (accepted.length > 0) onFileSelect(accepted[0]);
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  });

  if (file) {
    return (
      <div className="card p-5 animate-fade-in-up">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-[var(--primary-bg)] flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-[var(--primary)]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">{file.name}</p>
            <p className="text-xs text-[var(--text-secondary)]">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
          <button
            onClick={() => onFileSelect(null)}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4 text-[var(--text-secondary)]" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`card p-12 text-center cursor-pointer transition-all duration-200 ${
        isDragActive
          ? "border-[var(--primary)] bg-[var(--primary-bg)] scale-[1.01]"
          : "hover:border-[var(--primary-light)] hover:bg-gray-50/50"
      }`}
    >
      <input {...getInputProps()} />
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors ${
          isDragActive
            ? "bg-[var(--primary)] text-white"
            : "bg-[var(--primary-bg)] text-[var(--primary)]"
        }`}
      >
        <Upload className="w-6 h-6" />
      </div>
      <p className="font-medium text-sm">
        {isDragActive ? "松开以上传简历" : "上传简历 (PDF)"}
      </p>
      <p className="text-xs text-[var(--text-secondary)] mt-1.5">
        拖拽或点击选择文件 · 最大 10MB
      </p>
    </div>
  );
}
