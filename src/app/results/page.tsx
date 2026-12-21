
import ResultsDashboard from "@/components/results/ResultsDashboard";
import Link from "next/link";

export const metadata = {
  title: "Optimization Results | Credex",
  description:
    "View your estimated LLM spending and potential cost optimization savings.",
};

export default function ResultsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          ← Back to Credex
        </Link>

        <div className="mt-6">
          <ResultsDashboard />
        </div>
      </div>
    </main>
  );
}
