import { modelCatalogue } from "@/lib/constants/models";
import { pricingData } from "./pricing-data";

export function validatePricingData() {
  const modelIds = modelCatalogue.map((model) => model.id);
  const pricingIds = pricingData.map((item) => item.modelId);

  const duplicatePricingIds = pricingIds.filter(
    (id, index) => pricingIds.indexOf(id) !== index
  );

  const missingPricing = modelIds.filter(
    (id) => !pricingIds.includes(id)
  );

  const unknownPricingModels = pricingIds.filter(
    (id) => !modelIds.includes(id)
  );

  const providers = [
    "openai",
    "anthropic",
    "google",
    "mistral",
    "deepseek",
    "hosted",
  ];

  const missingProviders = providers.filter(
    (provider) =>
      !pricingData.some((item) => item.provider === provider)
  );

  return {
    isValid:
      duplicatePricingIds.length === 0 &&
      missingPricing.length === 0 &&
      unknownPricingModels.length === 0 &&
      missingProviders.length === 0,

    duplicatePricingIds,
    missingPricing,
    unknownPricingModels,
    missingProviders,
  };
}