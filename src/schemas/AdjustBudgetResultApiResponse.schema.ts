import { z } from "zod";
import { AdjustBudgetResultSchema } from "./AdjustBudgetResult.schema";

export const AdjustBudgetResultApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": AdjustBudgetResultSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type AdjustBudgetResultApiResponse = z.infer<typeof AdjustBudgetResultApiResponseSchema>;
