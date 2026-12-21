# Credex — Development Retrospective

## 1. The Hardest Bug and How I Found It

One of the challenging parts of building Credex was debugging the optimization engine, particularly when multiple optimization techniques were applied to the same workload.

The engine needed to calculate savings from prompt caching, batch processing, cheaper model recommendations, and committed capacity. Initially, I focused on getting each calculation working independently. However, combining these techniques introduced another challenge: ensuring that savings were not counted twice.

I approached this by testing the individual functions first and then testing the combined optimization calculation. I compared the expected results against the actual output and examined how the remaining workload was calculated after each optimization.

I also added a dedicated test to check that caching and batch savings were not double-counted. This helped make the calculation sequence more explicit and gave me greater confidence in the deterministic engine.

The main lesson was that passing individual unit tests does not automatically mean that combined business logic is correct. Testing interactions between optimization techniques is equally important.

## 2. A Decision I Reversed During the Week

One decision I reconsidered during development was selecting the AI models for the Credex model catalogue.

Initially, the selection process focused on having different options across providers, including flagship, mid-tier, and smaller models. However, I realized that selecting models based only on their apparent position in a provider's product range was not sufficient.

For a cost optimization tool, model selection directly affects the credibility of the recommendations. A model must have identifiable pricing information and a reasonable relationship with the workload tasks for which it is recommended.

I therefore reconsidered the selection criteria and placed greater importance on provider pricing documentation, model identifiers, task suitability, and the distinction between different quality tiers.

This changed how I thought about the model catalogue. It should not simply contain a collection of popular models; it should support explainable and defensible recommendations.

One important limitation remains: the model catalogue and pricing information still need a complete official-source verification before the estimates can be treated as production-accurate.

## 3. How My Intake Prompt Evolved

The original idea for Credex included converting plain-English descriptions of AI usage into structured workload information.

For example, a user might say that their application handles around 10,000 customer-support requests every month and uses an LLM to generate responses.

A basic extraction prompt could interpret this description and produce a workload object. However, the description does not necessarily specify average input tokens, output tokens, repeated prompt share, or batch eligibility.

Treating missing information as confirmed data could produce misleading cost estimates.

To address this, I documented a structured prompt that instructs the model not to invent missing values, to identify assumptions, and to use model identifiers from the application's catalogue. I also created a Zod validation schema to validate the structured response before it can be used.

Two automated tests were added to verify that valid structured data is accepted and an empty workload response is rejected.

The limitation is that I did not complete a live LLM integration or test the prompt against actual model responses. The prompt and validation layer are therefore documented groundwork rather than a fully operational AI intake feature.

## 4. How I Used AI Coding Tools

I used ChatGPT as a development assistant throughout the six-day project. I used it to understand implementation approaches, discuss TypeScript structures, debug errors, develop test cases, and improve project documentation.

I worked incrementally rather than asking an AI tool to generate the entire application in one attempt. I implemented features step by step, ran the application, checked the output, and used test results to decide what needed attention next.

I did not treat generated code, model identifiers, or pricing figures as automatically correct. These areas require independent verification, particularly because Credex is intended to provide financial cost estimates.

I also used automated tests to check the deterministic calculation logic instead of relying only on explanations from an AI assistant.

One important lesson was that AI-generated suggestions can sound convincing without being sufficiently verified. This reinforced the need to inspect the actual code, understand the formulas, and run tests before accepting a proposed solution.

The experience taught me that AI coding tools are most useful as assistants for reasoning and iteration, while the developer remains responsible for the correctness of the final implementation.

## 5. Self-Rating

| Area | Rating | Reason |
|---   |     ---:|    ---|
| Discipline | 8/10 | Followed the six-day development schedule and maintained dated progress and Git commits. |
| Code quality | 7/10 | Used TypeScript, reusable modules, validation schemas, and automated tests, although some features remain incomplete. |
| Design sense | 7/10 | Built a clean landing page, workload form, and results dashboard with a consistent interface. |
| Problem-solving | 8/10 | Debugged calculation issues and used unit tests to verify individual and combined optimization logic. |
| Product thinking | 7/10 | Considered workload requirements, cost-saving opportunities, and potential customers, but real customer validation remains incomplete. |

Overall, Credex helped me understand that building a useful product requires more than implementing a working interface. It also requires reliable calculations, defensible assumptions, testing, and honest communication about limitations.