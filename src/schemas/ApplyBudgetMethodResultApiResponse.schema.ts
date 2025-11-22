import { z } from "zod";
import { ApplyBudgetMethodResultSchema } from "./ApplyBudgetMethodResult.schema";

export const ApplyBudgetMethodResultApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": ApplyBudgetMethodResultSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type ApplyBudgetMethodResultApiResponse = z.infer<typeof ApplyBudgetMethodResultApiResponseSchema>;
