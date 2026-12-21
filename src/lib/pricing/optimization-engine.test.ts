
import { describe, expect, it } from "vitest";

import {
  calculateCachingSavings,
  calculateBatchSavings,
  recommendCheaperModel,
  calculateCombinedOptimization,
  calculateCommittedCapacitySavings,
  calculateFinalOptimizationSummary,
} from "./optimization-engine";

import type { Workload } from "@/types/workload";

const sampleWorkload: Workload = {
  id: "cache-test-1",
  provider: "openai",
  modelId: "gpt-6.2-sol",
  requestsPerMonth: 10000,
  inputTokensPerRequest: 1000,
  outputTokensPerRequest: 500,
  taskType: "chat",
  qualityRequirement: "good-enough",
  repeatedPrefixShare: 30,
  batchEligibleShare: 0,
};

describe("Caching Optimization", () => {
  // 1. CACHING TESTS

  it("calculates caching savings correctly", () => {
    const result = calculateCachingSavings(sampleWorkload);

    expect(result.cacheableInputTokens).toBe(3_000_000);
    expect(result.originalInputCost).toBe(6);
    expect(result.cachedInputCost).toBeCloseTo(0.3);
    expect(result.estimatedSavings).toBeCloseTo(5.7);
  });

  it("returns zero savings when repeated prefix share is zero", () => {
    const workload: Workload = {
      ...sampleWorkload,
      repeatedPrefixShare: 0,
    };

    const result = calculateCachingSavings(workload);

    expect(result.estimatedSavings).toBe(0);
  });

  it("throws an error when repeated prefix share exceeds 100", () => {
    const workload: Workload = {
      ...sampleWorkload,
      repeatedPrefixShare: 120,
    };

    expect(() => calculateCachingSavings(workload)).toThrow(
      "Repeated prefix share must be between 0 and 100."
    );
  });

  // 2. BATCH TESTS

  it("calculates batch savings correctly for eligible requests", () => {
    const workload: Workload = {
      ...sampleWorkload,
      batchEligibleShare: 50,
    };

    const result = calculateBatchSavings(workload);

    expect(result.eligibleInputTokens).toBe(5_000_000);
    expect(result.eligibleOutputTokens).toBe(2_500_000);
    expect(result.originalCost).toBe(35);
    expect(result.batchCost).toBe(17.5);
    expect(result.estimatedSavings).toBe(17.5);
  });

  it("returns zero batch savings when the model has no batch pricing", () => {
    const workload: Workload = {
      ...sampleWorkload,
      provider: "mistral",
      modelId: "mistral-5-0-flash",
      batchEligibleShare: 50,
    };

    const result = calculateBatchSavings(workload);

    expect(result.estimatedSavings).toBe(0);
    expect(result.batchCost).toBe(result.originalCost);
  });

  it("throws an error when batch eligible share exceeds 100", () => {
    const workload: Workload = {
      ...sampleWorkload,
      batchEligibleShare: 120,
    };

    expect(() => calculateBatchSavings(workload)).toThrow(
      "Batch eligible share must be between 0 and 100."
    );
  });

  // 3. MODEL RECOMMENDATION TESTS

  it("recommends a cheaper model for good-enough workloads", () => {
    const workload: Workload = {
      ...sampleWorkload,
      modelId: "gpt-6.2-sol",
      qualityRequirement: "good-enough",
    };

    const result = recommendCheaperModel(workload);

    expect(result).not.toBeNull();
    expect(result?.recommendedModel.id).toBe("gpt-6.1-terra");
    expect(result?.estimatedSavings).toBeGreaterThan(0);
  });

  it("does not recommend a smaller model when frontier quality is required", () => {
    const workload: Workload = {
      ...sampleWorkload,
      modelId: "gpt-6.3-astra",
      qualityRequirement: "frontier",
    };

    const result = recommendCheaperModel(workload);

    expect(result).toBeNull();
  });

  it("returns null when no cheaper eligible model exists", () => {
    const workload: Workload = {
      ...sampleWorkload,
      modelId: "gpt-6-luna",
      qualityRequirement: "cheapest",
    };

    const result = recommendCheaperModel(workload);

    expect(result).toBeNull();
  });

  it("does not recommend a cheaper model unsuitable for the selected task", () => {
    const workload: Workload = {
      ...sampleWorkload,
      modelId: "gpt-6.1-terra",
      taskType: "rag",
      qualityRequirement: "cheapest",
    };

    const result = recommendCheaperModel(workload);

    expect(result).toBeNull();
  });

  it("recommends a cheaper model when it supports the selected task", () => {
    const workload: Workload = {
      ...sampleWorkload,
      modelId: "gpt-6.2-sol",
      taskType: "chat",
      qualityRequirement: "good-enough",
    };

    const result = recommendCheaperModel(workload);

    expect(result).not.toBeNull();
    expect(result?.recommendedModel.id).toBe("gpt-6.1-terra");
    expect(result?.estimatedSavings).toBeGreaterThan(0);

    expect(
      result?.recommendedModel.suitableTasks
    ).toContain("chat");
  });

  // 4. COMBINED OPTIMIZATION TESTS

  it("calculates combined caching, batch and routing savings", () => {
    const workload: Workload = {
      ...sampleWorkload,
      repeatedPrefixShare: 30,
      batchEligibleShare: 50,
    };

    const result = calculateCombinedOptimization(workload);

    expect(result.currentSpend).toBe(70);
    expect(result.cachingSavings).toBeCloseTo(5.7);
    expect(result.batchSavings).toBeCloseTo(12.25);
    expect(result.routingSavings).toBeCloseTo(26.025);
    expect(result.totalSavings).toBeCloseTo(43.975);
    expect(result.optimizedSpend).toBeCloseTo(26.025);
  });


it("does not double-count caching and batch savings", () => {
  const workload: Workload = {
    ...sampleWorkload,
    repeatedPrefixShare: 30,
    batchEligibleShare: 50,
  };

  const result = calculateCombinedOptimization(workload);

  // Batch savings should apply only to the remaining
  // non-cached eligible request share (35%).
  expect(result.cachingSavings).toBeCloseTo(5.7);
  expect(result.batchSavings).toBeCloseTo(12.25);

  // Full 50% batch savings would be $17.50.
  // The combined calculation must use the reduced share.
  expect(result.batchSavings).toBeLessThan(17.5);

  // Verify that the two savings are not counted twice.
  expect(
    result.cachingSavings + result.batchSavings
  ).toBeCloseTo(17.95);
});


  it("returns zero optimization savings when no optimization is eligible", () => {
    const workload: Workload = {
      ...sampleWorkload,
      repeatedPrefixShare: 0,
      batchEligibleShare: 0,
      qualityRequirement: "frontier",
    };

    const result = calculateCombinedOptimization(workload);

    expect(result.cachingSavings).toBe(0);
    expect(result.batchSavings).toBe(0);
    expect(result.routingSavings).toBe(0);
    expect(result.totalSavings).toBe(0);
    expect(result.optimizedSpend).toBe(70);
  });

  it("does not produce negative optimized spend", () => {
    const workload: Workload = {
      ...sampleWorkload,
      repeatedPrefixShare: 100,
      batchEligibleShare: 100,
    };

    const result = calculateCombinedOptimization(workload);

    expect(result.optimizedSpend).toBeGreaterThanOrEqual(0);
  });

  // 5. COMMITTED CAPACITY TESTS

  it("calculates a 20% committed-capacity discount correctly", () => {
    const result = calculateCommittedCapacitySavings(1000);

    expect(result.discountPercentage).toBe(20);
    expect(result.originalSpend).toBe(1000);
    expect(result.estimatedSavings).toBe(200);
    expect(result.discountedSpend).toBe(800);
  });

  it("returns zero savings when monthly spend is zero", () => {
    const result = calculateCommittedCapacitySavings(0);

    expect(result.estimatedSavings).toBe(0);
    expect(result.discountedSpend).toBe(0);
  });

  it("rejects negative monthly spend", () => {
    expect(() =>
      calculateCommittedCapacitySavings(-100)
    ).toThrow(
      "Monthly spend must be a valid non-negative number."
    );
  });

  // 6. FINAL SUMMARY TESTS

  it("calculates final spend with committed capacity enabled", () => {
    const workload: Workload = {
      ...sampleWorkload,
      repeatedPrefixShare: 30,
      batchEligibleShare: 50,
    };

    const result = calculateFinalOptimizationSummary(
      workload,
      true
    );

    expect(result.currentSpend).toBe(70);
    expect(result.cachingSavings).toBeCloseTo(5.7);
    expect(result.batchSavings).toBeCloseTo(12.25);
    expect(result.routingSavings).toBeCloseTo(26.025);
    expect(result.optimizationSavings).toBeCloseTo(43.975);
    expect(result.optimizedSpend).toBeCloseTo(26.025);
    expect(result.committedCapacitySavings).toBeCloseTo(5.205);
    expect(result.finalSpend).toBeCloseTo(20.82);
    expect(result.totalSavings).toBeCloseTo(49.18);
  });

  it("does not apply committed capacity when disabled", () => {
    const result = calculateFinalOptimizationSummary(
      sampleWorkload,
      false
    );

    expect(result.committedCapacitySavings).toBe(0);
    expect(result.finalSpend).toBeCloseTo(32.15);
  });

  it("keeps total savings consistent with current and final spend", () => {
    const result = calculateFinalOptimizationSummary(
      sampleWorkload,
      true
    );

    expect(result.totalSavings).toBeCloseTo(
      result.currentSpend - result.finalSpend
    );
  });
});
