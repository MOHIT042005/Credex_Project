
import { describe, expect, it } from "vitest";
import {
  calculateWorkloadCost,
  calculateCurrentSpend,
} from "./cost-engine";
import type { Workload } from "@/types/workload";

const sampleWorkload: Workload = {
  id: "test-1",
  provider: "openai",
  modelId: "gpt-6.2-sol",
  requestsPerMonth: 10000,
  inputTokensPerRequest: 1000,
  outputTokensPerRequest: 500,
  taskType: "chat",
  qualityRequirement: "good-enough",
  repeatedPrefixShare: 0,
  batchEligibleShare: 0,
};

describe("Cost Engine", () => {
  it("calculates input and output costs correctly", () => {
    const result = calculateWorkloadCost(sampleWorkload);

    expect(result.totalInputTokens).toBe(10_000_000);
    expect(result.totalOutputTokens).toBe(5_000_000);
    expect(result.inputCost).toBe(20);
    expect(result.outputCost).toBe(50);
    expect(result.totalCost).toBe(70);
  });

  it("calculates total spend across multiple workloads", () => {
    const secondWorkload: Workload = {
      ...sampleWorkload,
      id: "test-2",
      requestsPerMonth: 5000,
    };

    const result = calculateCurrentSpend([
      sampleWorkload,
      secondWorkload,
    ]);

    expect(result).toBe(105);
  });

  it("throws an error when model pricing is missing", () => {
    const invalidWorkload: Workload = {
      ...sampleWorkload,
      modelId: "unknown-model",
    };

    expect(() => calculateWorkloadCost(invalidWorkload)).toThrow(
      "Pricing not found for model: unknown-model"
    );
  });

  it("returns zero spend for an empty workload list", () => {
    const result = calculateCurrentSpend([]);

    expect(result).toBe(0);
  });

  it("calculates zero cost when monthly requests are zero", () => {
    const zeroRequestWorkload: Workload = {
      ...sampleWorkload,
      requestsPerMonth: 0,
    };

    const result = calculateWorkloadCost(zeroRequestWorkload);

    expect(result.totalCost).toBe(0);
    expect(result.totalInputTokens).toBe(0);
    expect(result.totalOutputTokens).toBe(0);
  });

});
