
export type Provider =
  | "openai"
  | "anthropic"
  | "google"
  | "mistral"
  | "deepseek"
  | "hosted";

export type TaskType =
  | "chat"
  | "classification"
  | "summarisation"
  | "code-generation"
  | "rag"
  | "agentic";

export type QualityRequirement =
  | "frontier"
  | "good-enough"
  | "cheapest";

export interface Workload {
  id: string;

  provider: Provider;
  modelId: string;

  requestsPerMonth: number;

  inputTokensPerRequest: number;
  outputTokensPerRequest: number;

  taskType: TaskType;

  qualityRequirement: QualityRequirement;

  repeatedPrefixShare: number;

  batchEligibleShare: number;
}
