import { describe, expect, it } from "vitest";
import { aiIntakeResponseSchema } from "./ai-intake";

describe("AI intake response validation", () => {
  it("accepts a valid structured workload response", () => {
    const response = {
      workloads: [
        {
          id: "workload-1",
          provider: "openai",
          modelId: "gpt-6.2-sol",
          requestsPerMonth: 10000,
          inputTokensPerRequest: 1000,
          outputTokensPerRequest: 500,
          taskType: "chat",
          qualityRequirement: "good-enough",
          repeatedPrefixShare: 30,
          batchEligibleShare: 0,
        },
      ],
      assumptions: ["Estimated monthly request volume"],
    };

    const result = aiIntakeResponseSchema.safeParse(response);

    expect(result.success).toBe(true);
  });

  it("rejects a response with no workloads", () => {
    const response = {
      workloads: [],
      assumptions: [],
    };

    const result = aiIntakeResponseSchema.safeParse(response);

    expect(result.success).toBe(false);
  });
});