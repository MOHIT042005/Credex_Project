
import type { Provider, TaskType } from "@/types/workload";

export type ModelTier = "flagship" | "mid-tier" | "smallest";

export interface ModelOption {
  id: string;
  name: string;
  provider: Provider;
  tier: ModelTier;
  description: string;
  suitableTasks?: TaskType[];
}


export const modelCatalogue: ModelOption[] = [
    //CHATGPT
  {
    id: "gpt-6.3-astra",
    name: "GPT-6.3 Astra",
    provider: "openai",
    tier: "flagship",
    description: "OpenAI's flagship model for complex reasoning and coding.",
    suitableTasks: [
  "chat",
  "code-generation",
  "rag",
  "agentic",
  "summarisation",
],},
  {
    id: "gpt-6.2-sol",
    name: "GPT-6.2 Sol",
    provider: "openai",
    tier: "mid-tier",
    description: "A balanced model for everyday work and agentic workloads.",
    suitableTasks: [
  "chat",
  "code-generation",
  "rag",
  "agentic",
],},
  {
  id: "gpt-6.1-terra",
  name: "GPT-6.1 Terra",
  provider: "openai",
  tier: "mid-tier",
  description: "An efficient model for visual reasoning, computer use, and everyday workloads.",
  suitableTasks: [
  "chat",
  "classification",
  "summarisation",
  "rag",
],},
  {
    id: "gpt-6-luna",
    name: "GPT-6 Luna",
    provider: "openai",
    tier: "smallest",
    description: "An efficient model for focused, high-volume workloads.",
  suitableTasks: [
  "chat",
  "classification",
  "summarisation",
],},
//CLAUDE
  {
    id: "claude-opus-5-5",
    name: "Claude Opus 5.5",
    provider: "anthropic",
    tier: "flagship",
    description: "Anthropic's flagship model for complex reasoning and agentic workloads.",
  suitableTasks: [
  "chat",
  "code-generation",
  "rag",
  "agentic",
  "summarisation",
],},
  {
    id: "claude-sonnet-5-5",
    name: "Claude Sonnet 5.5",
    provider: "anthropic",
    tier: "mid-tier",
    description: "A balanced model for coding, reasoning, and everyday tasks.",
  suitableTasks: [
  "chat",
  "classification",
  "code-generation",
  "rag",
  "summarisation",
  "agentic",
],},
  {
    id: "claude-haiku-5-5",
    name: "Claude Haiku 5.5",
    provider: "anthropic",
    tier: "smallest",
    description: "A fast and efficient model for high-volume tasks.",
  suitableTasks: [
  "chat",
  "classification",
  "summarisation",
  "rag",
],},
//GOOGLE-GEMINI
  
  {
    id: "gemini-3.1-pro-preview",
    name: "Gemini 3.1 Pro",
    provider: "google",
    tier: "flagship",
    description: "A high-performance model for complex coding, reasoning, and agentic workflows.",
  suitableTasks: [
  "chat",
  "code-generation",
  "rag",
  "agentic",
  "summarisation",
],},
  {
    id: "gemini-3.5-flash",
    name: "Gemini 3.5 Flash",
    provider: "google",
    tier: "mid-tier",
    description: "A fast and efficient model for everyday coding and agentic workloads.",
  suitableTasks: [
  "chat",
  "classification",
  "code-generation",
  "rag",
  "summarisation",
  "agentic",
],},
  {
    id: "gemini-3.5-flash-lite",
    name: "Gemini 3.5 Flash-Lite",
    provider: "google",
    tier: "smallest",
    description: "A cost-efficient model for classification, extraction, and high-volume tasks.",
  suitableTasks: [
  "chat",
  "classification",
  "summarisation",
],},

//MISTRAL
  
  {
    id: "mistral-large-4-0",
    name: "Mistral Large 4",
    provider: "mistral",
    tier: "flagship",
    description: "Mistral's most capable model for agentic coding and complex workloads.",
  suitableTasks: [
  "chat",
  "code-generation",
  "rag",
  "agentic",
  "summarisation",
],},
  {
    id: "mistral-5-0-flash",
    name: "Mistral 5 Flash",
    provider: "mistral",
    tier: "mid-tier",
    description: "A hybrid model for instruction following, reasoning, and coding.",
  suitableTasks: [
  "chat",
  "classification",
  "code-generation",
  "rag",
  "summarisation",
],},
  {
    id: "mistral-5-0-nano",
    name: "Mistral 5 Nano",
    provider: "mistral",
    tier: "smallest",
    description: "A compact model for efficient, lower-cost workloads.",
  suitableTasks: [
  "chat",
  "classification",
  "summarisation",
],},

//DEEPSEEK
 
  {
    id: "deepseek-v4-pro",
    name: "DeepSeek V4-Pro",
    provider: "deepseek",
    tier: "flagship",
    description: "A powerful model for complex reasoning, coding, and agentic workloads.",
 suitableTasks: [
  "chat",
  "code-generation",
  "rag",
  "agentic",
  "summarisation",
],},
  {
    id: "deepseek-flash",
    name: "DeepSeek V4.1-Flash",
    provider: "deepseek",
    tier: "smallest",
    description: "An efficient multimodal model for chat, coding, RAG, and high-volume workloads.",
  suitableTasks: [
  "chat",
  "classification",
  "code-generation",
  "rag",
  "summarisation",
  "agentic",
],},
// GROK
  {
    id: "openai/gpt-oss-120b",
    name: "GPT-OSS 120B (Groq)",
    provider: "hosted",
    tier: "flagship",
    description: "A powerful open-weight reasoning model hosted by Groq.",
  suitableTasks: [
  "chat",
  "classification",
  "code-generation",
  "rag",
  "summarisation",
  "agentic",
],},
  {
    id: "openai/gpt-oss-20b",
    name: "GPT-OSS 20B (Groq)",
    provider: "hosted",
    tier: "mid-tier",
    description: "A smaller open-weight reasoning model for balanced workloads.",
  suitableTasks: [
  "chat",
  "classification",
  "code-generation",
  "rag",
  "summarisation",
],},
  {
    id: "qwen/qwen3.8-27b",
    name: "Qwen 3.8 27B (Groq)",
    provider: "hosted",
    tier: "smallest",
    description: "A preview open-weight model hosted by Groq; availability may change.",
  suitableTasks: [
  "chat",
  "classification",
  "code-generation",
  "rag",
  "summarisation",
  "agentic",
],},

  

];

