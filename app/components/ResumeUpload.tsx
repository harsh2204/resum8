"use client";

import { useState, useCallback } from "react";

interface ResumeUploadProps {
  onUpload: (file: File) => void;
  isProcessing: boolean;
}

export default function ResumeUpload({ onUpload, isProcessing }: ResumeUploadProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type === "application/pdf") {
      onUpload(file);
    }
  }, [onUpload]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === "application/pdf") {
      onUpload(file);
    }
  }, [onUpload]);

  return (
    <div
      className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
        isDragging
          ? "border-blue-500 bg-blue-50 dark:bg-blue-950/20"
          : "border-zinc-300 dark:border-zinc-700"
      } ${isProcessing ? "opacity-50 pointer-events-none" : ""}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept="application/pdf"
        onChange={handleFileSelect}
        className="hidden"
        id="resume-upload"
        disabled={isProcessing}
      />
      <label
        htmlFor="resume-upload"
        className="cursor-pointer flex flex-col items-center gap-4"
      >
        <svg
          className="w-16 h-16 text-zinc-400 dark:text-zinc-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
          />
        </svg>
        <div className="flex flex-col gap-2">
          <p className="text-lg font-medium text-zinc-900 dark:text-zinc-100">
            {isProcessing ? "Processing resume..." : "Upload your resume"}
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Drag and drop a PDF file here, or click to browse
          </p>
        </div>
      </label>
    </div>
  );
}

