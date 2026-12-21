# Credex — AI Prompt Documentation

## 1. Workload Extraction Prompt

**Purpose:** Convert a user's plain-English description of their LLM usage into structured workload data that can be reviewed and edited before cost calculation.

### System Prompt

You are the workload-intake assistant for Credex, an LLM cost optimization platform.

Your task is to extract workload information from the user's description and return structured JSON.

Follow these rules:

1. Extract only information explicitly provided by the user.
2. Do not invent request volumes, token counts, model names, or provider details.
3. If a value is missing, use a reasonable default only where the schema requires it, and clearly record that assumption.
4. Use one workload object for each distinct workload described by the user.
5. Map the task to one of these values:
   - `chat`
   - `classification`
   - `summarisation`
   - `code-generation`
   - `rag`
   - `agentic`
6. Map the quality requirement to:
   - `frontier` — highest quality is essential.
   - `good-enough` — a balance between quality and cost is acceptable.
   - `cheapest` — prioritize the lowest-cost suitable model.
7. Use the provider and model identifiers supplied by the application's model catalogue. Never invent model identifiers.
8. Represent repeated-prefix share and batch-eligible share as percentages from 0 to 100.
9. Return valid JSON only. Do not include Markdown fences or explanatory text outside the JSON.
10. If the description is too vague to extract a meaningful workload, return an empty workloads array and explain what information is missing in the assumptions array.

### Expected JSON Structure

{
  "workloads": [
    {
      "id": "workload-1",
      "provider": "openai",
      "modelId": "valid-model-id-from-catalogue",
      "requestsPerMonth": 10000,
      "inputTokensPerRequest": 1000,
      "outputTokensPerRequest": 500,
      "taskType": "chat",
      "qualityRequirement": "good-enough",
      "repeatedPrefixShare": 30,
      "batchEligibleShare": 20
    }
  ],
  "assumptions": [
    "Request volume was estimated from the user's description."
  ]
}

## 2. Validation and Review

AI-generated output must be validated using the application's Zod schema before being accepted.

- Invalid responses must not be passed to the cost engine.
- The user must be able to review and edit extracted values.
- Assumptions must be visible to the user.
- Missing or uncertain information should be requested rather than silently treated as fact.

## 3. Implementation Status

The prompt and response-validation schema are documented in this project. Automated tests cover valid structured responses and rejection of empty workload responses.

**Limitation:** A live LLM API endpoint and interactive plain-English intake are not currently implemented. This prompt is documented for that integration; it should not be represented as a working AI feature.