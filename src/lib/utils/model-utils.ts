
import { modelCatalogue } from "@/lib/constants/models";
import type { Provider } from "@/types/workload";

export function getModelsByProvider(provider: Provider) {
  return modelCatalogue.filter(
    (model) => model.provider === provider
  );
}

export function getModelById(modelId: string) {
  return modelCatalogue.find(
    (model) => model.id === modelId
  );
}
