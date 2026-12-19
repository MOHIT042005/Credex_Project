
# Model Quality Tiers

## 1. Purpose

Credex uses model quality tiers to identify potentially cheaper alternatives for a user's LLM workloads.

The objective is not simply to recommend the cheapest available model. It is to find a lower-cost model that is reasonably suitable for the workload while respecting the user's quality requirement.

A model's suitability depends on the task being performed. For example, a model suitable for classification may not be suitable for complex agentic workflows or advanced code generation.

## 2. Tier Definitions

Credex initially groups models into three broad tiers:

| Tier | Meaning | Typical Workloads |
|---|---|---|
| Flagship | Models positioned for demanding reasoning and complex tasks | Complex coding, advanced reasoning, agentic workflows |
| Mid-tier | Models balancing capability, speed and cost | General chat, summarisation, everyday coding, RAG |
| Smallest | Models designed for high-volume and cost-sensitive workloads | Classification, extraction, routing and simple summarisation |

These tiers are indicative categories, not universal quality rankings.

## 3. Evaluation Methodology

Credex considers the following factors when assessing model suitability:

1. **Provider positioning:** Official provider documentation describing the model's intended use cases.
2. **Task suitability:** Whether the documented capabilities align with the workload's task type.
3. **Benchmark evidence:** Public benchmark results where comparable and relevant results are available.
4. **Cost:** Input and output token prices from the provider's official pricing documentation.
5. **Quality requirement:** The user's preference for frontier quality, a good balance, or the lowest-cost suitable option.

A model's tier alone does not prove that it will achieve the same output quality as another model.

## 4. Important Limitations

- Model tiers are initial recommendation heuristics, not guarantees of equivalent performance.
- Benchmark scores may use different datasets, evaluation methods and versions.
- Provider descriptions are useful for understanding intended use cases but are not independent quality evaluations.
- Actual model performance should be validated against representative customer prompts and outputs.
- Where reliable evidence is unavailable, Credex should avoid making unsupported quality claims.


## 5. Initial Model Catalogue and Task Suitability

The following mapping uses official provider descriptions to identify potential workload suitability. It is a starting heuristic for Credex, not a guarantee that one model will perform as well as another.

### OpenAI

| Model | Tier | Potentially Suitable Workloads |
|---|---|---|
| GPT-6.3 Astra | Flagship | Complex coding, research, advanced reasoning |
| GPT-6.2 Sol | Mid-tier | General chat, coding, multi-step workflows |
| GPT-6.1 Terra | Mid-tier | Visual reasoning, focused tasks, computer use |
| GPT-6 Luna | Smallest | Repetitive tasks, extraction, high-volume workloads |

### Anthropic

| Model | Tier | Potentially Suitable Workloads |
|---|---|---|
| Claude Opus 5.5 | Flagship | Complex coding, long-running agentic workflows |
| Claude Sonnet 5.5 | Mid-tier | Coding, data analysis, content creation, tool use |
| Claude Haiku 5.5 | Smallest | Classification, extraction, routing, summarisation |

### Google Gemini

| Model | Tier | Potentially Suitable Workloads |
|---|---|---|
| Gemini 3.1 Pro Preview | Flagship | More demanding reasoning and complex tasks |
| Gemini 3.5 Flash | Mid-tier | General-purpose tasks, coding and agentic workflows |
| Gemini 3.5 Flash-Lite | Smallest | Classification, extraction, routing and high-throughput tasks |

### Mistral

| Model | Tier | Potentially Suitable Workloads |
|---|---|---|
| Mistral Large 4 | Flagship | General reasoning, coding, tool use and agentic workloads |
| Mistral 5 Flash | Mid-tier | Coding and agentic workloads |
| Mistral 5 Nano | Smallest | High-volume, latency-sensitive and cost-sensitive workloads |

### DeepSeek

| Model | Tier | Potentially Suitable Workloads |
|---|---|---|
| DeepSeek V4 Pro | Flagship | More demanding reasoning and complex workloads |
| DeepSeek Flash | Smallest | Cost-sensitive workloads and general-purpose tasks |

### Hosted Open-Weight Models

| Model | Tier | Potentially Suitable Workloads |
|---|---|---|
| GPT-OSS 120B | Flagship | More demanding general-purpose workloads |
| GPT-OSS 20B | Mid-tier | Lower-latency and cost-sensitive workloads |
| Qwen 3.8 27B | Smallest | Candidate for cost-sensitive workloads; validate suitability through testing |

## 6. Recommendation Rules

Credex uses the user's quality requirement as an initial filter:

- **Must stay frontier:** Only flagship models are considered.
- **Good enough is fine:** Flagship and mid-tier models are considered.
- **Cheapest that works:** All tiers are considered.

The recommendation engine then estimates the cost of eligible alternatives and identifies a cheaper candidate.

These rules are preliminary. A tier-based filter does not establish equivalent quality across providers. Cross-provider recommendations should be treated as candidates for evaluation, not guaranteed replacements.

## 7. Validation and Future Improvements

Future improvements should include:

1. Add task-specific suitability rather than relying only on broad model tiers.
2. Compare models using public benchmarks relevant to each workload.
3. Allow users to test candidate models against representative prompts.
4. Measure output quality, latency and reliability alongside cost.
5. Refresh model IDs, availability and documentation whenever providers release new versions.
