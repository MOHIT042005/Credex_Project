
import WorkloadForm from "@/components/workload/WorkloadForm";
import Link from "next/link";

export const metadata = {
  title: "Workload Analyzer",
  description: "Enter your AI workloads to explore LLM cost optimization opportunities.",
};

export default function AnalyzerPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6">
      <div className="mx-auto mb-8 max-w-5xl">
        <Link
          href="/"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          ← Back to Credex
        </Link>

        <div className="mt-6">
          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Credex Analyzer
          </span>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Understand your AI spending.
          </h1>

          <p className="mt-3 max-w-2xl text-slate-600">
            Tell us how your application uses AI models. Credex will help
            identify opportunities to reduce your LLM API costs.
          </p>
        </div>
      </div>

      <WorkloadForm />
    </main>
  );
}
