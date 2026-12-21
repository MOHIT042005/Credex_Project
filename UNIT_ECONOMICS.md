# Credex — Unit Economics

## 1. Business Model

Credex is initially designed as a free LLM cost analysis tool. Its purpose is to help developers and AI-focused businesses understand their current model spending and identify possible cost-saving opportunities.

The initial free product can attract users and help validate demand. A paid offering may later provide advanced reports, historical cost tracking, automated price alerts, and team-level workload management.

## 2. Revenue Opportunities

Potential revenue streams include:

- **Free plan:** Basic workload analysis and estimated savings.
- **Pro plan:** More workloads, detailed reports, saved analyses, and price-change alerts.
- **Team plan:** Shared dashboards, team access, and consolidated workload reporting.

These are proposed tiers, not launched products. Pricing and willingness to pay need validation through customer interviews.

## 3. Main Cost Drivers

The main expected operating costs are:

1. **Hosting:** Running the web application and its backend.
2. **Database:** Storing user accounts, leads, and saved reports.
3. **LLM API usage:** Processing plain-English workload descriptions if AI intake is implemented.
4. **Transactional email:** Sending confirmations and product updates.
5. **Monitoring and security:** Logging, abuse prevention, and infrastructure monitoring.

The deterministic pricing and optimization engine itself does not require an LLM API call.

## 4. Cost-Control Strategy

Credex should minimize operating costs by:

- Performing pricing and optimization calculations locally or on the server without unnecessary LLM calls.
- Keeping AI intake optional rather than making it necessary for every analysis.
- Limiting input length and request frequency.
- Applying per-IP rate limits to expensive endpoints.
- Setting a hard daily LLM API spending limit.
- Using caching where appropriate for repeated server-side operations.

The application should never expose provider API keys in browser code.

## 5. Illustrative Economics

The following is an example for planning purposes, not actual Credex operating data.

Assume a future Pro subscription costs $19 per month.

If 100 customers subscribe:

- Monthly recurring revenue: $1,900.
- If estimated variable infrastructure and service costs are $3 per customer, variable costs total $300.
- Contribution before fixed expenses: $1,600.
- Contribution margin: approximately 84.2%.

This example excludes payment processing, taxes, customer acquisition, salaries, and other fixed expenses. Actual economics will depend on infrastructure usage and customer behavior.

## 6. Key Risks

- Users may prefer existing provider dashboards.
- Users may not trust estimated savings without real workload data.
- Free users may create infrastructure or API costs without converting.
- Provider pricing changes may make the catalogue inaccurate.
- Advanced integrations may increase support and maintenance costs.

## 7. Next Steps

Before launching paid plans, Credex should validate demand with real users, measure repeat usage, estimate actual infrastructure costs, and test willingness to pay. The business should prioritize sustainable unit economics rather than optimizing for registrations alone.