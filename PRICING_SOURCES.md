
# Credex - Pricing Sources

Last reviewed: 19 December 2026

All prices used by Credex must be sourced from official provider
documentation. Prices are stored in USD per one million tokens.

## 1. OpenAI

Official pricing:
https://developers.openai.com/api/docs/pricing

Pricing fields to track:
- Standard input price
- Standard output price
- Cached input price
- Batch input and output prices
- Applicable context-length pricing

## 2. Anthropic

Official pricing:
https://platform.claude.com/docs/en/about-claude/pricing

Pricing fields to track:
- Standard input price
- Standard output price
- Cache write price
- Cache read price
- Batch pricing
- Long-context pricing conditions

## 3. Google Gemini

Official pricing:
https://cloud.google.com/model-garden/pricing

Pricing fields to track:
- Standard input price
- Standard output price
- Cached input price
- Batch pricing
- Regional pricing
- Promotional pricing expiry

## 4. Mistral

Official pricing:
https://docs.mistral.ai/inference/pricing

Pricing fields to track:
- Standard input price
- Standard output price
- Cached input price
- Batch pricing
- Priority pricing

## 5. DeepSeek

Official pricing:
https://api-docs.deepseek.com/quick_start/pricing/

Pricing fields to track:
- Peak input price
- Off-peak input price
- Cache-hit input price
- Peak output price
- Off-peak output price

## 6. Groq

Official model catalogue:
https://console.groq.com/docs/models

Official pricing:
https://groq.com/pricing/

Pricing fields to track:
- Input price
- Output price
- Model availability
- Production or preview status

## Pricing Rules

1. Never invent a model ID or price.
2. Keep all prices in USD per one million tokens.
3. Record the source URL for every model.
4. Record the date on which prices were checked.
5. Do not assume all providers support prompt caching.
6. Do not apply batch discounts to requests that cannot be batched.
7. Distinguish promotional pricing from standard pricing.
8. Recheck prices before submission.
