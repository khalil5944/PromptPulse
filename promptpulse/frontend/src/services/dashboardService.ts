import api from "./api";
import type { Engineer, AIModel, Usage } from "../types";

export interface DashboardData {
  engineers: Engineer[];
  models: AIModel[];
  usages: Usage[];
  totalTokens: number;
}

export async function getDashboardData(): Promise<DashboardData> {
  const [engineersResponse, modelsResponse, usagesResponse] =
    await Promise.all([
      api.get<Engineer[]>("/engineers"),
      api.get<AIModel[]>("/models"),
      api.get<Usage[]>("/usages"),
    ]);

  const engineers = engineersResponse.data;
  const models = modelsResponse.data;
  const usages = usagesResponse.data;

  const now = new Date();

  const totalTokens = usages
    .filter((usage) => {
      const date = new Date(usage.usedAt);

      return (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    })
    .reduce(
      (total, usage) =>
        total + usage.inputTokens + usage.outputTokens,
      0
    );

  return {
    engineers,
    models,
    usages,
    totalTokens,
  };
}
