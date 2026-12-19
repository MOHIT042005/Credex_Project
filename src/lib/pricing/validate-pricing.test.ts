
import { describe, expect, it } from "vitest";
import { validatePricingData } from "./validate-pricing";

describe("Pricing Data Validation", () => {
  it("confirms that all catalogue models have pricing", () => {
    const result = validatePricingData();

    expect(result.missingPricing).toEqual([]);
  });

  it("confirms that pricing data has no duplicate or unknown models", () => {
    const result = validatePricingData();

    expect(result.duplicatePricingIds).toEqual([]);
    expect(result.unknownPricingModels).toEqual([]);
  });
});
