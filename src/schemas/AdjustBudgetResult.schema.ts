import { z } from "zod";

export const AdjustBudgetResultSchema = z.object({
  "budgetId": z.string().optional(),
  "previousAmount": z.number().optional(),
  "newAmount": z.number().optional(),
  "adjustmentAmount": z.number().optional(),
  "reason": z.string().nullable().optional()
});

export type AdjustBudgetResult = z.infer<typeof AdjustBudgetResultSchema>;
