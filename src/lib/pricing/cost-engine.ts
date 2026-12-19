
import { pricingData } from "./pricing-data";
import type { Workload } from "@/types/workload";

export interface WorkloadCost {
  workloadId: string;
  modelId: string;
  totalInputTokens: number;
  totalOutputTokens: number;
  inputCost: number;
  outputCost: number;
  totalCost: number;
}

export function calculateWorkloadCost(
  workload: Workload
): WorkloadCost {
  const pricing = pricingData.find(
    (item) => item.modelId === workload.modelId
  );

  if (!pricing) {
    throw new Error(
      `Pricing not found for model: ${workload.modelId}`
    );
  }

  const totalInputTokens =
    workload.requestsPerMonth *
    workload.inputTokensPerRequest;

  const totalOutputTokens =
    workload.requestsPerMonth *
    workload.outputTokensPerRequest;

  const inputCost =
    (totalInputTokens / 1_000_000) *
    pricing.inputPricePerMillion;

  const outputCost =
    (totalOutputTokens / 1_000_000) *
    pricing.outputPricePerMillion;

  return {
    workloadId: workload.id,
    modelId: workload.modelId,
    totalInputTokens,
    totalOutputTokens,
    inputCost,
    outputCost,
    totalCost: inputCost + outputCost,
  };
}

export function calculateCurrentSpend(
  workloads: Workload[]
): number {
  return workloads.reduce(
    (total, workload) =>
      total + calculateWorkloadCost(workload).totalCost,
    0
  );
}
