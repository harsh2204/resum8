"use client";

import { useState } from "react";
import ResumeUpload from "./components/ResumeUpload";
import ResumeResults from "./components/ResumeResults";
import SavedAnalyses from "./components/SavedAnalyses";
import { saveAnalysis, SavedAnalysis } from "./lib/db";

interface RoleSuggestion {
  title: string;
  matchScore: number;
  reasoning: string;
}

interface Improvement {
  category: string;
  suggestion: string;
  priority: "high" | "medium" | "low";
}

interface CompanyLink {
  name: string;
  url: string;
  role: string;
  matchReason: string;
}

export default function Home() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<{
    roles: RoleSuggestion[];
    improvements: Improvement[];
    companies: CompanyLink[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentFileName, setCurrentFileName] = useState<string | null>(null);

  const handleUpload = async (file: File) => {
    setIsProcessing(true);
    setError(null);
    setResults(null);
    setCurrentFileName(file.name);

    try {
      // Step 1: Parse PDF
      const formData = new FormData();
      formData.append("file", file);

      const parseResponse = await fetch("/api/parse-pdf", {
        method: "POST",
        body: formData,
      });

      if (!parseResponse.ok) {
        const errorData = await parseResponse.json();
        throw new Error(errorData.error || "Failed to parse PDF");
      }

      const { text } = await parseResponse.json();

      // Step 2: Analyze resume with AI
      const analyzeResponse = await fetch("/api/analyze-resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resumeText: text }),
      });

      if (!analyzeResponse.ok) {
        const errorData = await analyzeResponse.json();
        throw new Error(errorData.error || "Failed to analyze resume");
      }

      const analysis = await analyzeResponse.json();
      setResults(analysis);

      // Step 3: Save to IndexedDB
      try {
        await saveAnalysis(text, analysis, file.name);
      } catch (dbError) {
        console.error("Failed to save analysis to IndexedDB:", dbError);
        // Don't fail the whole operation if saving fails
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSelectSavedAnalysis = (analysis: SavedAnalysis) => {
    setResults(analysis.results);
    setCurrentFileName(analysis.fileName || null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <main className="container mx-auto max-w-4xl px-4 py-12">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-4 text-zinc-900 dark:text-zinc-100">
            AI Resume Parser
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Upload your resume to get personalized role suggestions, improvement
            tips, and company recommendations
          </p>
        </div>

        <ResumeUpload onUpload={handleUpload} isProcessing={isProcessing} />

        {error && (
          <div className="mt-6 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-red-800 dark:text-red-200">{error}</p>
          </div>
        )}

        {results && (
          <div className="mt-8">
            {currentFileName && (
              <div className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
                Analyzing: <span className="font-medium">{currentFileName}</span>
              </div>
            )}
            <ResumeResults
              roles={results.roles}
              improvements={results.improvements}
              companies={results.companies}
            />
          </div>
        )}

        <SavedAnalyses onSelectAnalysis={handleSelectSavedAnalysis} />
      </main>
    </div>
  );
}
