"use client";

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

interface ResumeResultsProps {
  roles: RoleSuggestion[];
  improvements: Improvement[];
  companies: CompanyLink[];
}

export default function ResumeResults({
  roles,
  improvements,
  companies,
}: ResumeResultsProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 dark:text-red-400";
      case "medium":
        return "text-yellow-600 dark:text-yellow-400";
      case "low":
        return "text-green-600 dark:text-green-400";
      default:
        return "text-zinc-600 dark:text-zinc-400";
    }
  };

  return (
    <div className="space-y-8 mt-8">
      {/* Role Suggestions */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
          Recommended Roles
        </h2>
        <div className="space-y-4">
          {roles.map((role, index) => (
            <div
              key={index}
              className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 bg-white dark:bg-zinc-900"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-xl font-medium text-zinc-900 dark:text-zinc-100">
                  {role.title}
                </h3>
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {role.matchScore}% match
                </span>
              </div>
              <p className="text-zinc-600 dark:text-zinc-400">{role.reasoning}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Resume Improvements */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
          Resume Improvements
        </h2>
        <div className="space-y-4">
          {improvements.map((improvement, index) => (
            <div
              key={index}
              className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 bg-white dark:bg-zinc-900"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100">
                  {improvement.category}
                </h3>
                <span
                  className={`text-sm font-medium capitalize ${getPriorityColor(
                    improvement.priority
                  )}`}
                >
                  {improvement.priority} priority
                </span>
              </div>
              <p className="text-zinc-600 dark:text-zinc-400">{improvement.suggestion}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Company Links */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
          Relevant Companies
        </h2>
        <div className="space-y-4">
          {companies.map((company, index) => (
            <div
              key={index}
              className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 bg-white dark:bg-zinc-900"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100">
                    {company.name}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{company.role}</p>
                </div>
                <a
                  href={company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  View →
                </a>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                {company.matchReason}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

