
# Build Log

## Day 1 — 2026-12-16

**Hours worked:** 2

**Shipped today:**
- Set up the Credex project using Next.js and TypeScript.
- Created the initial landing page with navigation, hero section, features, and footer.
- Added the basic styling using Tailwind CSS.
- Updated the website title and description.

**Learned:**
- Got familiar with the Next.js project structure and App Router.
- Understood how page.tsx and layout.tsx work.
- Practised using Tailwind classes to style React components.

**Stuck on:**
- Faced a small issue with npm commands in PowerShell because of its execution policy.
- Also had to locate my Desktop folder since it was redirected to OneDrive. Both issues were resolved.

**Tomorrow:**
- Start working on the workload input form.
- Allow users to add multiple workloads.
- Work on form validation and saving form data so it doesn't disappear after refreshing the page.


## Day 2 — 2026-12-17

**Hours worked:** 3

**Shipped today:**
- Created the workload data types and validation schema.
- Added the initial model catalogue for six AI provider categories.
- Built the workload analyzer with provider and model selection.
- Added support for multiple workload entries.
- Added all required workload usage fields.
- Implemented browser storage so workload data remains available after refreshing.
- Added Zod validation for workload inputs.
- Connected the homepage to the workload analyzer.

**Learned:**
- Worked with TypeScript interfaces and union types.
- Used React state and effects to manage dynamic form data.
- Learned how localStorage preserves information across browser refreshes.
- Used Zod to validate user input.
- Understood how Next.js App Router handles separate pages.

**Stuck on:**
- Faced a prerendering issue with random ID generation in Next.js. Resolved it by generating IDs only when new workloads are added.

**Tomorrow:**
- Travel day. No major development planned.

## Day 3 — 2026-12-18

**Hours worked:** 0

**Shipped today:**
- No major development work due to travel.

**Learned:**
- No new technical work completed today.

**Stuck on:**
- No development blockers encountered.

**Tomorrow:**
- Start implementing the pricing and optimization engine.
- Work on calculating current monthly LLM costs.
- Add caching, batch processing, and model optimization calculations.


## Day 4 — 2026-12-19

**Hours worked:** 3

**Shipped today:**
- Created the pricing data structure for the supported AI providers.
- Added documentation for official provider pricing sources.
- Implemented the cost calculation engine for monthly input and output token expenses.
- Added prompt caching and batch processing savings calculations.
- Implemented cheaper model recommendations based on workload requirements and task suitability.
- Added routing savings estimates and the 20% committed-capacity discount.
- Created automated tests for cost and optimization calculations.
- Added architecture documentation covering the application structure, design decisions, and limitations.
- Successfully ran all automated tests and the production build.
- Committed and pushed the changes to GitHub.

**Learned:**
- Learned how to calculate LLM API costs using input and output token pricing.
- Understood how prompt caching and batch processing can reduce API expenses.
- Learned to separate pricing logic from optimization logic.
- Practised writing automated tests for cost calculations.
- Understood the importance of documenting assumptions and limitations in an application.

**Stuck on:**
- Worked through some issues with expected values in optimization tests.
- Had to organize the pricing and optimization calculations into separate modules.
- Documented limitations around caching, batch processing, and routing estimates.

**Tomorrow:**
- Start building the results dashboard.
- Display current and optimized monthly spending.
- Calculate annual savings.
- Show the savings breakdown for each optimization method.
- Add workload-level cost details.
## Day 5 — 2026-12-20

**Hours worked:** 2

**Shipped today:**
- Created a separate Results Dashboard page.
- Connected the dashboard to the existing optimization engine.
- Implemented current monthly spend and optimized monthly spend calculations.
- Added monthly and annual savings summaries.
- Displayed savings from prompt caching, batch processing, model routing, and committed capacity.
- Added a visual savings breakdown using horizontal bars.
- Implemented savings-based recommendations for different customer spending levels.
- Added cheaper model recommendations for individual workloads.
- Connected the workload analyzer to the results page.
- Added workload-wise cost and savings details.

**Learned:**
- Learned how to connect different pages and components in Next.js.
- Practised passing data between application components.
- Understood how to display calculated results using React.
- Learned how to create visual charts using CSS.
- Understood how model recommendations can help users make cost optimization decisions.

**Stuck on:**
- Had to locate the correct sections in the dashboard component while adding new features.
- Worked on integrating model recommendations with the existing optimization engine.
- Fixed a minor whitespace issue before preparing the Git commit.

**Tomorrow:**
- Complete the remaining MVP features.
- Work on AI-assisted workload intake and other pending requirements.
- Review application functionality and documentation.
- Run final tests and prepare the final submission.
## Day 6 — 2026-12-21

**Hours worked:** 2

**Shipped today:**
- Added GitHub Actions CI workflow for automated validation.
- Added AI intake response schema and validation tests.
- Added and updated project documentation, including TESTS.md, PROMPTS.md, RETRO.md, GTM.md, UNIT_ECONOMICS.md, METRICS.md and LANDING_COPY.md.
- Fixed ESLint issues across application components.
- Fixed the TypeScript layout type issue that initially failed GitHub Actions.
- Successfully passed ESLint, TypeScript type-check, automated tests and production build.
- Pushed the final fixes to GitHub and verified that Credex CI passed.

**Learned:** Learned how to configure CI/CD with GitHub Actions, resolve lint and TypeScript issues, and validate application quality before submission.

**Stuck on:** The initial GitHub Actions run failed because of an unavailable `LayoutProps` type. Resolved it by using React's `ReactNode` type.
