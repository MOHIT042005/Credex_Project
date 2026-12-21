# Credex Test Documentation

## Test Framework
- Vitest
- TypeScript
- Automated tests are located alongside the pricing engine modules.

## Current Test Coverage

### 1. Cost Engine Tests
File: `src/lib/pricing/cost-engine.test.ts`

Five tests cover:
1. Correct calculation of input and output token costs.
2. Correct aggregation of multiple workload costs.
3. Error handling when model pricing is missing.
4. Empty workload list returns zero spend.
5. Zero-request workload returns zero spend.

### 2. Optimization Engine Tests
File: `src/lib/pricing/optimization-engine.test.ts`

Twenty-one tests cover:
- Prompt caching savings.
- Batch processing savings.
- Cheaper model recommendations.
- Combined optimization calculations.
- Avoiding double-counting between caching and batch savings.
- Meterline committed-capacity discount.
- Final optimization summary.

### 3. Pricing Validation Tests
File: `src/lib/pricing/validate-pricing.test.ts`

Two tests cover pricing catalogue validation, including missing or inconsistent pricing entries.

## Test Execution

Run all automated tests:

```bash
npm test

## 4. AI Intake Validation Tests

File: `src/lib/validations/ai-intake.test.ts`

Two tests cover:
1. Accepting a valid structured workload response.
2. Rejecting an AI response containing no workloads.

These tests validate the expected structured response format. They do not test a live LLM API integration.

## Updated Test Result

- Test files: 4 passed
- Tests: 30 passed
- Failed tests: 0