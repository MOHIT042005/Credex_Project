import { z } from "zod";
import { workloadSchema } from "./workload";

export const aiIntakeResponseSchema = z
  .object({
    workloads: z.array(workloadSchema).min(1).max(20),
    assumptions: z.array(z.string()).default([]),
  })
  .strict();

export type AIIntakeResponse = z.infer<
  typeof aiIntakeResponseSchema
>;