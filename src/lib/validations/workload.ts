
import { z } from "zod";

export const workloadSchema = z.object({
  id: z.string().min(1, "Workload ID is required"),

  provider: z.enum([
    "openai",
    "anthropic",
    "google",
    "mistral",
    "deepseek",
    "hosted",
  ]),

  modelId: z.string().min(1, "Please select a model"),

  requestsPerMonth: z
    .number()
    .int()
    .min(1, "Monthly requests must be at least 1"),

  inputTokensPerRequest: z
    .number()
    .int()
    .min(0, "Input tokens cannot be negative"),

  outputTokensPerRequest: z
    .number()
    .int()
    .min(0, "Output tokens cannot be negative"),

  taskType: z.enum([
    "chat",
    "classification",
    "summarisation",
    "code-generation",
    "rag",
    "agentic",
  ]),

  qualityRequirement: z.enum([
    "frontier",
    "good-enough",
    "cheapest",
  ]),

  repeatedPrefixShare: z
    .number()
    .min(0)
    .max(100, "Must not exceed 100%"),

  batchEligibleShare: z
    .number()
    .min(0)
    .max(100, "Must not exceed 100%"),
});

export type WorkloadFormData = z.infer<typeof workloadSchema>;

export const workloadsSchema = z
  .array(workloadSchema)
  .min(1, "Add at least one workload")
  .max(20, "You can add a maximum of 20 workloads");
