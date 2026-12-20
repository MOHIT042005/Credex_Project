
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  providerOptions,
  taskTypeOptions,
  qualityOptions,
} from "@/lib/constants/workload-options";

import { getModelsByProvider } from "@/lib/utils/model-utils";

import type { Workload, Provider } from "@/types/workload";

import { workloadsSchema } from "@/lib/validations/workload";

const STORAGE_KEY = "credex-workloads";

function createWorkload(id: string): Workload {
  return {
    id,
    provider: "openai",
    modelId: "",
    requestsPerMonth: 10000,
    inputTokensPerRequest: 1000,
    outputTokensPerRequest: 500,
    taskType: "chat",
    qualityRequirement: "good-enough",
    repeatedPrefixShare: 0,
    batchEligibleShare: 0,
  };
}

export default function WorkloadForm() {
  const router = useRouter();

  const [workloads, setWorkloads] = useState<Workload[]>([
    createWorkload("workload-1"),
  ]);

  const [isLoaded, setIsLoaded] = useState(false);

  // Restore saved workloads after the component mounts.
  useEffect(() => {
    try {
      const savedWorkloads = localStorage.getItem(STORAGE_KEY);

      if (savedWorkloads) {
        const parsedWorkloads: unknown = JSON.parse(savedWorkloads);

        if (
          Array.isArray(parsedWorkloads) &&
          parsedWorkloads.length > 0 &&
          parsedWorkloads.every(
            (item) =>
              item &&
              typeof item.id === "string" &&
              typeof item.provider === "string" &&
              typeof item.modelId === "string"
          )
        ) {
          setWorkloads(parsedWorkloads as Workload[]);
        }
      }
    } catch {
      console.error("Could not restore saved workloads.");
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save workloads whenever their values change.
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(workloads)
      );
    } catch {
      console.error("Could not save workloads to local storage.");
    }
  }, [workloads, isLoaded]);

function validateWorkloads() {
  const result = workloadsSchema.safeParse(workloads);

  if (!result.success) {
    const errors = result.error.issues.map((issue) => {
      const workloadIndex = issue.path[0];

      if (typeof workloadIndex === "number") {
        return `Workload ${workloadIndex + 1}: ${issue.message}`;
      }

      return issue.message;
    });

    setValidationErrors(errors);
    setValidationSuccess(false);

    return;
  }

  setValidationErrors([]);
  setValidationSuccess(true);

  router.push("/results");
}


  // Update an individual workload field.
  function updateWorkload<K extends keyof Workload>(
    workloadId: string,
    field: K,
    value: Workload[K]
  ) {
        setValidationErrors([]);
        setValidationSuccess(false);
    
        setWorkloads((current) =>
      current.map((workload) =>
        workload.id === workloadId
          ? { ...workload, [field]: value }
          : workload
      )
    );
  }

  const [validationErrors, setValidationErrors] = useState<string[]>([]);
const [validationSuccess, setValidationSuccess] = useState(false);

  // Change provider and reset its selected model.
  function handleProviderChange(
    workloadId: string,
    provider: Provider
  ) {
    const availableModels = getModelsByProvider(provider);

    setWorkloads((current) =>
      current.map((workload) =>
        workload.id === workloadId
          ? {
              ...workload,
              provider,
              modelId: availableModels[0]?.id ?? "",
            }
          : workload
      )
    );
  }

  // Add another workload.
  function addWorkload() {
    setValidationErrors([]);
setValidationSuccess(false);
    setWorkloads((current) => [
      ...current,
      createWorkload(`workload-${crypto.randomUUID()}`),
    ]);
  }

  // Remove a workload.
  function removeWorkload(workloadId: string) {
    setValidationErrors([]);
setValidationSuccess(false);
    setWorkloads((current) =>
      current.filter(
        (workload) => workload.id !== workloadId
      )
    );
  }

  if (!isLoaded) {
    return (
      <section className="mx-auto w-full max-w-5xl rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-sm text-slate-600">
          Loading your saved workloads...
        </p>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Define your AI workloads
        </h2>

        <p className="mt-2 text-sm text-slate-600">
          Enter your current AI usage to discover potential savings.
          Your workloads are saved automatically in this browser.
        </p>
      </div>

      {workloads.map((workload, index) => {
        const availableModels = getModelsByProvider(
          workload.provider
        );

        return (
          <div
            key={workload.id}
            className="space-y-5 rounded-xl border border-slate-200 bg-white p-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-slate-900">
                Workload {index + 1}
              </h3>

              {workloads.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeWorkload(workload.id)}
                  className="text-sm font-medium text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  AI Provider
                </label>

                <select
                  value={workload.provider}
                  onChange={(event) =>
                    handleProviderChange(
                      workload.id,
                      event.target.value as Provider
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 p-2.5"
                >
                  {providerOptions.map((provider) => (
                    <option
                      key={provider.value}
                      value={provider.value}
                    >
                      {provider.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  AI Model
                </label>

                <select
                  value={workload.modelId}
                  onChange={(event) =>
                    updateWorkload(
                      workload.id,
                      "modelId",
                      event.target.value
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 p-2.5"
                >
                  <option value="" disabled>
                    Select a model
                  </option>

                  {availableModels.map((model) => (
                    <option key={model.id} value={model.id}>
                      {model.name} ({model.tier})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Monthly API Requests
                </label>

                <input
                  type="number"
                  min="1"
                  value={workload.requestsPerMonth}
                  onChange={(event) =>
                    updateWorkload(
                      workload.id,
                      "requestsPerMonth",
                      Number(event.target.value)
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 p-2.5"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Average Input Tokens / Request
                </label>

                <input
                  type="number"
                  min="0"
                  value={workload.inputTokensPerRequest}
                  onChange={(event) =>
                    updateWorkload(
                      workload.id,
                      "inputTokensPerRequest",
                      Number(event.target.value)
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 p-2.5"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Average Output Tokens / Request
                </label>

                <input
                  type="number"
                  min="0"
                  value={workload.outputTokensPerRequest}
                  onChange={(event) =>
                    updateWorkload(
                      workload.id,
                      "outputTokensPerRequest",
                      Number(event.target.value)
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 p-2.5"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Task Type
                </label>

                <select
                  value={workload.taskType}
                  onChange={(event) =>
                    updateWorkload(
                      workload.id,
                      "taskType",
                      event.target.value as Workload["taskType"]
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 p-2.5"
                >
                  {taskTypeOptions.map((task) => (
                    <option key={task.value} value={task.value}>
                      {task.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Quality Requirement
                </label>

                <select
                  value={workload.qualityRequirement}
                  onChange={(event) =>
                    updateWorkload(
                      workload.id,
                      "qualityRequirement",
                      event.target.value as Workload["qualityRequirement"]
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 p-2.5"
                >
                  {qualityOptions.map((quality) => (
                    <option key={quality.value} value={quality.value}>
                      {quality.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Repeated Input Prefix (%)
                </label>

                <input
                  type="number"
                  min="0"
                  max="100"
                  value={workload.repeatedPrefixShare}
                  onChange={(event) =>
                    updateWorkload(
                      workload.id,
                      "repeatedPrefixShare",
                      Number(event.target.value)
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 p-2.5"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Requests That Can Wait Up to 24 Hours (%)
                </label>

                <input
                  type="number"
                  min="0"
                  max="100"
                  value={workload.batchEligibleShare}
                  onChange={(event) =>
                    updateWorkload(
                      workload.id,
                      "batchEligibleShare",
                      Number(event.target.value)
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 p-2.5"
                />
              </div>
            </div>
          </div>
        );
      })}

      <button
        type="button"
        onClick={addWorkload}
        className="rounded-lg border border-indigo-600 px-5 py-2.5 font-semibold text-indigo-600 hover:bg-indigo-50"
      >
        + Add another workload
      </button>

      <div className="space-y-3">
  <button
    type="button"
    onClick={validateWorkloads}
    className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
  >
    Validate Workloads
  </button>

  {validationErrors.length > 0 && (
    <div className="rounded-lg border border-red-200 bg-red-50 p-4">
      <h3 className="font-semibold text-red-700">
        Please fix the following errors:
      </h3>

      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-red-600">
        {validationErrors.map((error, index) => (
          <li key={index}>{error}</li>
        ))}
      </ul>
    </div>
  )}

  {validationSuccess && (
    <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
      All workloads are valid. You're ready for the next step!
    </div>
  )}
</div>

    </section>
  );
}
