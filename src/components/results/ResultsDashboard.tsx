
"use client";

import { useEffect, useState } from "react";

import type { Workload } from "@/types/workload";

import {
  calculateFinalOptimizationSummary,
  recommendCheaperModel,
  type FinalOptimizationSummary,
} from "@/lib/pricing/optimization-engine";

const STORAGE_KEY = "credex-workloads";

export default function ResultsDashboard() {
  const [workloads, setWorkloads] = useState<Workload[]>([]);
  const [results, setResults] = useState<FinalOptimizationSummary[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
  const timer = window.setTimeout(() => {
    try {
      const savedWorkloads = localStorage.getItem(STORAGE_KEY);

      if (!savedWorkloads) {
        setError("No saved workloads found. Please enter your workloads first.");
        return;
      }

      const parsed: unknown = JSON.parse(savedWorkloads);

      if (!Array.isArray(parsed) || parsed.length === 0) {
        setError("No valid workloads found. Please return to the analyzer.");
        return;
      }

      setWorkloads(parsed as Workload[]);

      const summaries = (parsed as Workload[]).map((workload) =>
        calculateFinalOptimizationSummary(workload, true)
      );

      setResults(summaries);
    } catch {
      setError(
        "Unable to calculate results. Please check your saved workload information."
      );
    } finally {
      setIsLoaded(true);
    }
  }, 0);

  return () => window.clearTimeout(timer);
}, []);

  const totalCurrentSpend = results.reduce(
    (total, result) => total + result.currentSpend,
    0
  );

  const totalOptimizedSpend = results.reduce(
    (total, result) => total + result.finalSpend,
    0
  );

  const totalMonthlySavings = totalCurrentSpend - totalOptimizedSpend;
  const annualSavings = totalMonthlySavings * 12;

  function formatCurrency(value: number) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(value);
  }

  if (!isLoaded) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        Loading your results...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
        <h2 className="font-semibold text-amber-800">
          Results unavailable
        </h2>
        <p className="mt-2 text-sm text-amber-700">{error}</p>
        <a
          href="/analyzer"
          className="mt-4 inline-block font-semibold text-indigo-600 hover:text-indigo-700"
        >
          Return to Workload Analyzer
        </a>
      </div>
    );
  }

  return (
    <section className="mx-auto w-full max-w-6xl space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
          Credex Results
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Your AI cost optimization report
        </h1>
        <p className="mt-2 text-slate-600">
          Review your estimated monthly spending and potential savings.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Current monthly spend</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {formatCurrency(totalCurrentSpend)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Optimized monthly spend</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {formatCurrency(totalOptimizedSpend)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Monthly savings</p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {formatCurrency(totalMonthlySavings)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Estimated annual savings</p>
          <p className="mt-2 text-2xl font-bold text-indigo-600">
            {formatCurrency(annualSavings)}
          </p>
        </div>
      </div>


<div className="rounded-xl border border-slate-200 bg-white p-6">
  {totalMonthlySavings > 1000 ? (
    <>
      <h2 className="text-xl font-bold text-slate-900">
        Significant savings opportunity!
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Your workload could save more than $1,000 per month.
        Meterline&apos;s committed-capacity option may provide an
        additional opportunity to reduce your AI infrastructure costs.
      </p>
    </>
  ) : totalMonthlySavings < 50 ? (
    <>
      <h2 className="text-xl font-bold text-slate-900">
        Your AI setup is already relatively efficient.
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        We found limited immediate savings opportunities.
        You can still keep an eye on future model price reductions
        to identify additional savings.
      </p>
      <a
        href="mailto:hello@meterline.example?subject=Notify%20me%20about%20LLM%20price%20drops"
        className="mt-4 inline-block font-semibold text-indigo-600 hover:text-indigo-700"
      >
        Request price-drop notifications →
      </a>
    </>
  ) : (
    <>
      <h2 className="text-xl font-bold text-slate-900">
        Optimization opportunities identified
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Your workload has some potential savings opportunities.
        Review the breakdown below to understand where the
        improvements come from.
      </p>
    </>
  )}
</div>


      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-bold text-slate-900">
          Optimization breakdown
        </h2>

        
<div className="mt-6 space-y-5">
  {[
    {
      label: "Prompt caching",
      value: results.reduce(
        (total, result) => total + result.cachingSavings,
        0
      ),
    },
    {
      label: "Batch processing",
      value: results.reduce(
        (total, result) => total + result.batchSavings,
        0
      ),
    },
    {
      label: "Model routing",
      value: results.reduce(
        (total, result) => total + result.routingSavings,
        0
      ),
    },
    {
      label: "Committed capacity",
      value: results.reduce(
        (total, result) =>
          total + result.committedCapacitySavings,
        0
      ),
    },
  ].map((item) => {
    const percentage =
      totalMonthlySavings > 0
        ? (item.value / totalMonthlySavings) * 100
        : 0;

    return (
      <div key={item.label}>
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-slate-700">
            {item.label}
          </span>

          <span className="text-sm font-semibold text-slate-900">
            {formatCurrency(item.value)}
          </span>
        </div>

        <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-500"
            style={{
              width: `${Math.min(percentage, 100)}%`,
            }}
          />
        </div>

        <p className="mt-1 text-xs text-slate-500">
          {percentage.toFixed(1)}% of total savings
        </p>
      </div>
    );
  })}
</div>

      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-bold text-slate-900">
          Workload-wise breakdown
        </h2>

        <div className="mt-5 space-y-5">
          {results.map((result, index) => {
            const workload = workloads[index];
            const recommendation = recommendCheaperModel(workload);

            return (
              <div
                key={result.workloadId}
                className="rounded-lg border border-slate-200 p-4"
              >
                <h3 className="font-semibold text-slate-900">
                  Workload {index + 1}
                </h3>

                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <p className="text-xs text-slate-500">Model</p>
                    <p className="mt-1 text-sm font-medium">
                      {workload.modelId}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Current spend</p>
                    <p className="mt-1 font-semibold">
                      {formatCurrency(result.currentSpend)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Final spend</p>
                    <p className="mt-1 font-semibold">
                      {formatCurrency(result.finalSpend)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Total savings</p>
                    <p className="mt-1 font-semibold text-emerald-700">
                      {formatCurrency(result.totalSavings)}
                    </p>
                  </div>
                </div>

{recommendation ? (
  <div className="mt-4 rounded-lg border border-indigo-200 bg-indigo-50 p-4">
    <p className="text-sm font-semibold text-indigo-800">
      Cheaper model recommendation
    </p>

    <p className="mt-2 text-sm text-slate-700">
      Consider switching to{" "}
      <span className="font-semibold">
        {recommendation.recommendedModel.name}
      </span>
      .
    </p>

    <div className="mt-3 grid gap-3 sm:grid-cols-2">
      <div>
        <p className="text-xs text-slate-500">
          Estimated recommended monthly cost
        </p>
        <p className="mt-1 font-semibold text-slate-900">
          {formatCurrency(recommendation.recommendedMonthlyCost)}
        </p>
      </div>

      <div>
        <p className="text-xs text-slate-500">
          Potential model-switching savings
        </p>
        <p className="mt-1 font-semibold text-emerald-700">
          {formatCurrency(recommendation.estimatedSavings)}
        </p>
      </div>
    </div>
  </div>
) : (
  <p className="mt-4 text-sm text-slate-500">
    No cheaper model was identified under the current quality and task requirements.
  </p>
)}
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-xs leading-5 text-slate-500">
        These figures are estimates based on the pricing data and optimization
        assumptions currently configured in Credex. Actual savings depend on
        provider pricing, workload characteristics, and feature eligibility.
      </p>

      <a
        href="/analyzer"
        className="inline-block rounded-lg border border-indigo-600 px-5 py-2.5 font-semibold text-indigo-600 hover:bg-indigo-50"
      >
        Edit workloads
      </a>
    </section>
  );
}
