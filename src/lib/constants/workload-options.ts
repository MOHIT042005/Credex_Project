
import type {
  TaskType,
  QualityRequirement,
  Provider,
} from "@/types/workload";

export const providerOptions: {
  value: Provider;
  label: string;
}[] = [
  { value: "openai", label: "OpenAI" },
  { value: "anthropic", label: "Anthropic" },
  { value: "google", label: "Google Gemini" },
  { value: "mistral", label: "Mistral" },
  { value: "deepseek", label: "DeepSeek" },
  { value: "hosted", label: "Hosted Open-Weight Models" },
];

export const taskTypeOptions: {
  value: TaskType;
  label: string;
}[] = [
  { value: "chat", label: "Chat" },
  { value: "classification", label: "Classification / Extraction" },
  { value: "summarisation", label: "Summarisation" },
  { value: "code-generation", label: "Code Generation" },
  { value: "rag", label: "RAG / Q&A" },
  { value: "agentic", label: "Agentic / Multi-step" },
];

export const qualityOptions: {
  value: QualityRequirement;
  label: string;
}[] = [
  { value: "frontier", label: "Must stay frontier" },
  { value: "good-enough", label: "Good enough is fine" },
  { value: "cheapest", label: "Cheapest that works" },
];
