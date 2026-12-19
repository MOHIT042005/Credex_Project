
import { pricingData } from "./pricing-data";
import type { Workload } from "@/types/workload";
import { modelCatalogue } from "@/lib/constants/models";
import type { ModelOption } from "@/lib/constants/models";

export interface CachingOptimization {
  workloadId: string;
  modelId: string;
  repeatedPrefixPercentage: number;
  cacheableInputTokens: number;
  originalInputCost: number;
  cachedInputCost: number;
  estimatedSavings: number;
}

export function calculateCachingSavings(
  workload: Workload
): CachingOptimization {
  const pricing = pricingData.find(
    (item) => item.modelId === workload.modelId
  );

  if (!pricing) {
    throw new Error(
      `Pricing not found for model: ${workload.modelId}`
    );
  }

  const percentage = workload.repeatedPrefixShare;

  if (percentage < 0 || percentage > 100) {
    throw new Error(
      "Repeated prefix share must be between 0 and 100."
    );
  }

  const totalInputTokens =
    workload.requestsPerMonth *
    workload.inputTokensPerRequest;

  const cacheableInputTokens =
    totalInputTokens * (percentage / 100);

  const originalInputCost =
    (cacheableInputTokens / 1_000_000) *
    pricing.inputPricePerMillion;

  const cachedInputCost =
    pricing.cachedInputPricePerMillion === undefined
      ? originalInputCost
      : (cacheableInputTokens / 1_000_000) *
        pricing.cachedInputPricePerMillion;

  return {
    workloadId: workload.id,
    modelId: workload.modelId,
    repeatedPrefixPercentage: percentage,
    cacheableInputTokens,
    originalInputCost,
    cachedInputCost,
    estimatedSavings: originalInputCost - cachedInputCost,
  };
}


export interface BatchOptimization {
  workloadId: string;
  modelId: string;
  eligiblePercentage: number;
  eligibleInputTokens: number;
  eligibleOutputTokens: number;
  originalCost: number;
  batchCost: number;
  estimatedSavings: number;
}

export function calculateBatchSavings(
  workload: Workload
): BatchOptimization {
  const pricing = pricingData.find(
    (item) => item.modelId === workload.modelId
  );

  if (!pricing) {
    throw new Error(
      `Pricing not found for model: ${workload.modelId}`
    );
  }

  const percentage = workload.batchEligibleShare;

  if (percentage < 0 || percentage > 100) {
    throw new Error(
      "Batch eligible share must be between 0 and 100."
    );
  }

  const eligibleInputTokens =
    workload.requestsPerMonth *
    workload.inputTokensPerRequest *
    (percentage / 100);

  const eligibleOutputTokens =
    workload.requestsPerMonth *
    workload.outputTokensPerRequest *
    (percentage / 100);

  const originalCost =
    (eligibleInputTokens / 1_000_000) *
      pricing.inputPricePerMillion +
    (eligibleOutputTokens / 1_000_000) *
      pricing.outputPricePerMillion;

  // Only calculate batch savings when both batch prices exist.
  if (
    pricing.batchInputPricePerMillion === undefined ||
    pricing.batchOutputPricePerMillion === undefined
  ) {
    return {
      workloadId: workload.id,
      modelId: workload.modelId,
      eligiblePercentage: percentage,
      eligibleInputTokens,
      eligibleOutputTokens,
      originalCost,
      batchCost: originalCost,
      estimatedSavings: 0,
    };
  }

  const batchCost =
    (eligibleInputTokens / 1_000_000) *
      pricing.batchInputPricePerMillion +
    (eligibleOutputTokens / 1_000_000) *
      pricing.batchOutputPricePerMillion;

  return {
    workloadId: workload.id,
    modelId: workload.modelId,
    eligiblePercentage: percentage,
    eligibleInputTokens,
    eligibleOutputTokens,
    originalCost,
    batchCost,
    estimatedSavings: originalCost - batchCost,
  };
}

export interface ModelRecommendation {
  currentModelId: string;
  recommendedModel: ModelOption;
  currentMonthlyCost: number;
  recommendedMonthlyCost: number;
  estimatedSavings: number;
}


export function recommendCheaperModel(
  workload: Workload
): ModelRecommendation | null {
  const currentModel = modelCatalogue.find(
    (model) => model.id === workload.modelId
  );

  if (!currentModel) {
    return null;
  }

  const currentPricing = pricingData.find(
    (item) => item.modelId === workload.modelId
  );

  if (!currentPricing) {
    return null;
  }

  const currentCost =
    (workload.requestsPerMonth *
      workload.inputTokensPerRequest *
      currentPricing.inputPricePerMillion) /
      1_000_000 +
    (workload.requestsPerMonth *
      workload.outputTokensPerRequest *
      currentPricing.outputPricePerMillion) /
      1_000_000;

  // Filter models according to the user's quality requirement.
  const allowedTiers: ModelOption["tier"][] =
    workload.qualityRequirement === "frontier"
      ? ["flagship"]
      : workload.qualityRequirement === "good-enough"
        ? ["flagship", "mid-tier"]
        : ["flagship", "mid-tier", "smallest"];

  // Find candidates that support the selected task.
  const candidates = modelCatalogue.filter(
    (model) =>
      model.provider === workload.provider &&
      allowedTiers.includes(model.tier) &&
      model.suitableTasks?.includes(workload.taskType) &&
      model.id !== workload.modelId
  );

  // Calculate the cost of each eligible candidate.
  const cheaperModels = candidates
    .map((model) => {
      const pricing = pricingData.find(
        (item) => item.modelId === model.id
      );

      if (!pricing) return null;

      const cost =
        (workload.requestsPerMonth *
          workload.inputTokensPerRequest *
          pricing.inputPricePerMillion) /
          1_000_000 +
        (workload.requestsPerMonth *
          workload.outputTokensPerRequest *
          pricing.outputPricePerMillion) /
          1_000_000;

      return { model, cost };
    })
    .filter(
      (candidate): candidate is {
        model: ModelOption;
        cost: number;
      } => candidate !== null && candidate.cost < currentCost
    )
    .sort((a, b) => a.cost - b.cost);

  if (cheaperModels.length === 0) {
    return null;
  }

  const best = cheaperModels[0];

  return {
    currentModelId: workload.modelId,
    recommendedModel: best.model,
    currentMonthlyCost: currentCost,
    recommendedMonthlyCost: best.cost,
    estimatedSavings: currentCost - best.cost,
  };
}


export interface CombinedOptimization {
  workloadId: string;
  currentSpend: number;
  cachingSavings: number;
  batchSavings: number;
  routingSavings: number;
  totalSavings: number;
  optimizedSpend: number;
}


export function calculateCombinedOptimization(
  workload: Workload
): CombinedOptimization {
  const pricing = pricingData.find(
    (item) => item.modelId === workload.modelId
  );

  if (!pricing) {
    throw new Error(
      `Pricing not found for model: ${workload.modelId}`
    );
  }

  const currentInputTokens =
    workload.requestsPerMonth *
    workload.inputTokensPerRequest;

  const currentOutputTokens =
    workload.requestsPerMonth *
    workload.outputTokensPerRequest;

  const currentSpend =
    (currentInputTokens / 1_000_000) *
      pricing.inputPricePerMillion +
    (currentOutputTokens / 1_000_000) *
      pricing.outputPricePerMillion;

  // Step 1: Calculate caching savings.
  const caching = calculateCachingSavings(workload);
  const cachingSavings = caching.estimatedSavings;

  // Step 2: Apply batch processing to the remaining
  // non-cached request share.
  const remainingBatchShare =
    workload.batchEligibleShare *
    (1 - workload.repeatedPrefixShare / 100);

  const batchWorkload: Workload = {
    ...workload,
    batchEligibleShare: remainingBatchShare,
  };

  const batch = calculateBatchSavings(batchWorkload);
  const batchSavings = batch.estimatedSavings;

  // Spend remaining after caching and batch optimization.
  const spendAfterCachingAndBatch = Math.max(
    0,
    currentSpend - cachingSavings - batchSavings
  );

  // Step 3: Calculate model-routing savings.
  const recommendation = recommendCheaperModel(workload);

  let routingSavings = 0;

  if (
    recommendation &&
    recommendation.currentMonthlyCost > 0
  ) {
    const routingSavingsPercentage =
      recommendation.estimatedSavings /
      recommendation.currentMonthlyCost;

    routingSavings =
      spendAfterCachingAndBatch * routingSavingsPercentage;
  }

  // Total savings from the first three optimization levers.
  const totalSavings =
    cachingSavings + batchSavings + routingSavings;

  return {
    workloadId: workload.id,
    currentSpend,
    cachingSavings,
    batchSavings,
    routingSavings,
    totalSavings,
    optimizedSpend: Math.max(0, currentSpend - totalSavings),
  };
}



export interface CommittedCapacityOptimization {
  originalSpend: number;
  discountedSpend: number;
  estimatedSavings: number;
  discountPercentage: number;
}

export function calculateCommittedCapacitySavings(
  monthlySpend: number
): CommittedCapacityOptimization {
  if (!Number.isFinite(monthlySpend) || monthlySpend < 0) {
    throw new Error("Monthly spend must be a valid non-negative number.");
  }

  const discountPercentage = 20;

  const estimatedSavings =
    monthlySpend * (discountPercentage / 100);

  return {
    originalSpend: monthlySpend,
    discountedSpend: monthlySpend - estimatedSavings,
    estimatedSavings,
    discountPercentage,
  };
}


export interface FinalOptimizationSummary {
  workloadId: string;
  currentSpend: number;
  cachingSavings: number;
  batchSavings: number;
  routingSavings: number;
  optimizationSavings: number;
  optimizedSpend: number;
  committedCapacitySavings: number;
  finalSpend: number;
  totalSavings: number;
}

export function calculateFinalOptimizationSummary(
  workload: Workload,
  useCommittedCapacity = false
): FinalOptimizationSummary {
  const combined = calculateCombinedOptimization(workload);

  const committed = useCommittedCapacity
    ? calculateCommittedCapacitySavings(combined.optimizedSpend)
    : {
        estimatedSavings: 0,
        discountedSpend: combined.optimizedSpend,
      };

  const finalSpend = committed.discountedSpend;

  return {
    workloadId: workload.id,
    currentSpend: combined.currentSpend,
    cachingSavings: combined.cachingSavings,
    batchSavings: combined.batchSavings,
    routingSavings: combined.routingSavings,
    optimizationSavings: combined.totalSavings,
    optimizedSpend: combined.optimizedSpend,
    committedCapacitySavings: committed.estimatedSavings,
    finalSpend,
    totalSavings: combined.currentSpend - finalSpend,
  };
}
