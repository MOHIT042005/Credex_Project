export interface ModelPricing {
  modelId: string;
  provider: string;

  // All prices are in USD per 1 million tokens.
  inputPricePerMillion: number;
  outputPricePerMillion: number;

  // Prompt caching
  cachedInputPricePerMillion?: number;
  cacheWrite5mPricePerMillion?: number;
  cacheWrite1hPricePerMillion?: number;

  // Batch API pricing
  batchInputPricePerMillion?: number;
  batchOutputPricePerMillion?: number;

  // Source and verification
  sourceUrl: string;
  lastVerified: string;
  notes?: string;
}