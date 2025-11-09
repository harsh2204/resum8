"use client";

import { useState, useEffect } from "react";
import { SavedAnalysis, getAllAnalyses, deleteAnalysis } from "../lib/db";
import ResumeResults from "./ResumeResults";

export default function SavedAnalyses({
  onSelectAnalysis,
}: {
  onSelectAnalysis?: (analysis: SavedAnalysis) => void;
}) {
  const [analyses, setAnalyses] = useState<SavedAnalysis[]>([]);
  const [selectedAnalysis, setSelectedAnalysis] = useState<SavedAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAnalyses();
  }, []);

  const loadAnalyses = async () => {
    try {
      setIsLoading(true);
      const saved = await getAllAnalyses();
      setAnalyses(saved);
    } catch (error) {
      console.error("Failed to load analyses:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelect = (analysis: SavedAnalysis) => {
    setSelectedAnalysis(analysis);
    if (onSelectAnalysis) {
      onSelectAnalysis(analysis);
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this analysis?")) {
      try {
        await deleteAnalysis(id);
        if (selectedAnalysis?.id === id) {
          setSelectedAnalysis(null);
        }
        await loadAnalyses();
      } catch (error) {
        console.error("Failed to delete analysis:", error);
        alert("Failed to delete analysis");
      }
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  if (isLoading) {
    return (
      <div className="mt-8 p-4 text-center text-zinc-600 dark:text-zinc-400">
        Loading saved analyses...
      </div>
    );
  }

  if (analyses.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
        Saved Analyses
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {analyses.map((analysis) => (
          <div
            key={analysis.id}
            onClick={() => handleSelect(analysis)}
            className={`border rounded-lg p-4 cursor-pointer transition-colors ${
              selectedAnalysis?.id === analysis.id
                ? "border-blue-500 bg-blue-50 dark:bg-blue-950/20"
                : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-medium text-zinc-900 dark:text-zinc-100 mb-1">
                  {analysis.fileName || "Resume Analysis"}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {formatDate(analysis.timestamp)}
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-500 mt-1">
                  {analysis.results.roles.length} roles •{" "}
                  {analysis.results.improvements.length} improvements •{" "}
                  {analysis.results.companies.length} companies
                </p>
              </div>
              <button
                onClick={(e) => handleDelete(analysis.id, e)}
                className="ml-4 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                aria-label="Delete analysis"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedAnalysis && (
        <div className="mt-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
              Analysis Details
            </h3>
            <button
              onClick={() => setSelectedAnalysis(null)}
              className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              Close
            </button>
          </div>
          <ResumeResults
            roles={selectedAnalysis.results.roles}
            improvements={selectedAnalysis.results.improvements}
            companies={selectedAnalysis.results.companies}
          />
        </div>
      )}
    </div>
  );
}

