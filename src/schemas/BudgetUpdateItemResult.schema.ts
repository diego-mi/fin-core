import { z } from "zod";

export const BudgetUpdateItemResultSchema = z.object({
  "budgetId": z.string().optional(),
  "newAmount": z.number().optional(),
  "success": z.boolean().optional(),
  "error": z.string().nullable().optional()
});

export type BudgetUpdateItemResult = z.infer<typeof BudgetUpdateItemResultSchema>;
