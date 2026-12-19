
# Credex — System Architecture

## 1. Project Overview

Credex is an LLM Cost Optimizer that helps businesses understand their monthly AI model expenses and identify potential cost-saving opportunities.

Users can enter multiple LLM workloads, including model selection, request volume, token usage, task type and optimization preferences.

The application calculates the estimated current spend and compares it with potential savings from:

- Prompt caching
- Batch processing
- Cheaper model routing
- Meterline committed capacity (20% assumed discount)

Credex also aims to provide AI-assisted workload intake, downloadable or shareable optimization reports and lead capture.

## 2. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | Next.js | Application interface and routing |
| Language | TypeScript | Type safety and maintainable code |
| Styling | Tailwind CSS | Responsive UI styling |
| Validation | Zod | Workload input validation |
| Testing | Vitest | Unit testing of pricing and optimization logic |
| State persistence | Browser localStorage | Retaining workload inputs across reloads |
| Backend | Next.js server-side routes | Future AI intake and lead processing |
| Database | To be integrated | Lead and report storage |
| LLM integration | Server-side API integration | Plain-English workload intake |

## 3. High-Level Architecture

The application follows a modular architecture. The frontend collects workload information, validation checks the inputs, and the pricing engine calculates current spend and potential savings.

The optimization engine evaluates available cost-saving strategies and returns a structured result for presentation.


## 4. Cost Calculation Engine

The cost engine calculates the estimated monthly expenditure for each workload using the selected model's published input and output token prices.

### Input Parameters

- Selected provider and model
- Monthly request volume
- Average input tokens per request
- Average output tokens per request

### Calculation

Total input tokens:

`Monthly requests × Average input tokens per request`

Total output tokens:

`Monthly requests × Average output tokens per request`

Input cost:

`(Total input tokens / 1,000,000) × Input price per million tokens`

Output cost:

`(Total output tokens / 1,000,000) × Output price per million tokens`

Total monthly spend:

`Input cost + Output cost`

All calculations are performed in USD.

## 5. Optimization Engine

The optimization engine evaluates four cost-saving opportunities.

### 5.1 Prompt Caching

Credex estimates savings from repeated input prefixes.

It compares the normal input-token price with the cached input-token price when the selected model has a cached pricing entry.

The current MVP calculation does not include cache-write charges, cache retention or provider-specific minimum-prefix requirements. Therefore, caching savings are indicative estimates.

### 5.2 Batch Processing

Credex estimates savings for requests that can tolerate delayed processing.

Only models with both input and output batch prices receive batch savings.

The current implementation allocates batch-eligible requests to the non-cached share to avoid counting the same request share twice.

### 5.3 Model Routing

Credex searches for a cheaper model using:

- User quality requirement
- Model tier
- Task suitability
- Available pricing data

The estimated routing percentage is calculated as:

`(Current model cost - Recommended model cost) / Current model cost`

This percentage is applied to the spend remaining after caching and batch optimization.

The estimate assumes the routed workload retains the same token profile and that the other optimization benefits remain available. Actual savings depend on model performance, provider eligibility and workload behaviour.

### 5.4 Committed Capacity

Credex models Meterline's committed-capacity offer as a flat 20% discount on the spend remaining after other optimizations.

This is an assumed commercial discount for the assignment, not a universal provider pricing rule.


## 6. Data Flow and Validation

### 6.1 Workload Data Flow

1. The user opens the workload analyzer.
2. The user selects a provider and model.
3. The user enters monthly requests and average token usage.
4. The user selects a task type and quality requirement.
5. The user enters repeated-prefix and batch-eligible percentages.
6. Zod validates the workload data.
7. Validated workload data is passed to the pricing and optimization engines.
8. The engines return monthly spend and estimated savings.

### 6.2 Input Validation

Credex uses Zod to validate workload inputs.

Validation covers:

- Required provider and model identifiers.
- Valid numeric request and token values.
- Valid task type and quality requirement.
- Repeated-prefix share between 0 and 100.
- Batch-eligible share between 0 and 100.
- A minimum of one workload and a maximum of 20 workloads.

Invalid inputs are rejected before they reach the cost calculation engine.

## 7. State Management and Persistence

The workload analyzer uses React state to manage workload entries.

Browser localStorage is used to retain workload information across page reloads.

The current storage key is:

`credex-workloads`

Workload data is restored when the analyzer loads and saved when the workload state changes.

This implementation provides browser-level persistence. It is not cloud synchronization or server-side storage.

## 8. Security and Reliability Considerations

The current application is primarily a frontend workload calculator.

The following safeguards and future implementation requirements are considered:

- Validate all user inputs before calculations.
- Never expose private API keys in client-side code.
- Keep future LLM API calls on the server side.
- Limit the length of plain-English intake requests.
- Apply rate limiting to LLM and lead-capture endpoints.
- Enforce the assignment's maximum $5 daily LLM API spend.
- Avoid storing sensitive customer information in public reports.
- Exclude email addresses and company names from shareable report data.
- Validate incoming server requests independently of frontend validation.

Server-side rate limiting, database security and LLM spending controls must be implemented before the corresponding backend features are released.

## 9. Testing Strategy

Credex uses Vitest for unit testing.

The current automated tests cover:

- Current input and output token cost calculations.
- Combined workload spending.
- Missing pricing records.
- Prompt caching calculations.
- Batch-processing calculations.
- Model recommendation and task suitability.
- Combined optimization calculations.
- Committed-capacity discounts.
- Final optimization summary calculations.

Additional integration tests will be required for future AI intake, lead capture, database operations and public report generation.

## 10. Current Implementation Status

| Component | Status |

| Next.js application setup | Implemented |
| Workload analyzer | Implemented |
| Multiple workload entries | Implemented |
| Zod validation | Implemented |
| Browser persistence | Implemented |
| Pricing catalogue | Initial implementation |
| Current spend engine | Implemented |
| Caching estimation | Implemented; cache-write costs excluded |
| Batch estimation | Implemented |
| Model recommendation | Implemented; provisional suitability rules |
| Combined optimization | Implemented |
| Committed-capacity calculation | Implemented as an assumed 20% discount |
| AI workload intake | Planned |
| Database and lead capture | Planned |
| Transactional email | Planned |
| Public shareable reports | Planned |
| Dynamic Open Graph images | Planned |

## 11. Design Decisions and Trade-offs

### 11.1 Next.js with TypeScript

Next.js was selected because it supports both frontend pages and server-side functionality. This will help us add AI intake, lead capture, and public report generation without introducing a separate backend framework.

TypeScript helps identify incorrect data types during development and makes the workload and pricing structures easier to maintain.

### 11.2 Zod for Input Validation

Zod is used to validate workload information before it reaches the cost calculation engine.

This helps prevent invalid values, such as negative request counts, missing model selections, or percentages outside the accepted range.

### 11.3 Local Storage for Initial Persistence

Browser local storage is currently used to preserve workload entries after a page refresh.

This keeps the initial application simple and avoids requiring database infrastructure for the workload form.

The limitation is that data is stored only in the user's browser and is not synchronized across devices.

### 11.4 Separate Cost and Optimization Engines

The pricing calculations and optimization calculations are maintained in separate modules.

This makes the application easier to test and maintain. It also allows pricing data to be updated without rewriting the optimization logic.

The calculation engine is deterministic and does not depend on an LLM. This ensures that the same valid inputs produce the same cost estimates.

### 11.5 Transparent Optimization Assumptions

Caching, batch processing, model routing, and committed-capacity discounts are calculated as separate optimization steps.

The current implementation uses simplified assumptions for some calculations. For example, caching and batch-eligible request shares are treated as non-overlapping, and routing savings are estimated using the difference between the current model and a recommended cheaper model.

These estimates should be treated as indicative rather than guaranteed production savings.

### 11.6 Current Trade-offs

The initial implementation prioritizes a working and testable cost calculation foundation.

Some features, including AI-assisted intake, persistent database storage, lead capture, email delivery, and public reports, are planned for subsequent development.

These features will be integrated without placing LLM calls inside the deterministic cost calculation engine.

## 12. Known Limitations and Future Improvements

### 12.1 Current Limitations

- The application currently supports workload entry and deterministic cost calculations, but the complete results dashboard is still under development.
- Pricing information is maintained in a local data file and must be checked against official provider pricing pages before submission.
- Model tiers and task suitability are initial heuristics. They do not guarantee equivalent output quality.
- Prompt caching estimates do not yet account for all provider-specific cache-write charges, minimum token requirements, or retention rules.
- Batch and caching savings use simplified assumptions about eligible request shares.
- Model routing currently estimates savings using a cheaper recommended model rather than simulating a configurable request distribution across multiple models.
- Workload information is stored in browser local storage and is not synchronized across devices.

### 12.2 Planned Improvements

- Verify model identifiers and pricing against official provider documentation.
- Improve caching calculations by including provider-specific cache-write costs and eligibility rules.
- Implement more detailed routing calculations with configurable traffic splits.
- Build a results dashboard with monthly spend, optimized spend, annual savings, and optimization breakdowns.
- Add AI-assisted workload intake with structured output and server-side validation.
- Integrate database-backed lead capture and transactional email.
- Generate public shareable reports while excluding personal and company-identifying information.
- Add server-side rate limiting and enforce the daily LLM usage budget.
- Expand automated tests to cover the complete application workflow.