import { z } from "zod";

export const BudgetCreateItemResultSchema = z.object({
  "budgetId": z.string().nullable().optional(),
  "categoryId": z.string().optional(),
  "success": z.boolean().optional(),
  "error": z.string().nullable().optional()
});

export type BudgetCreateItemResult = z.infer<typeof BudgetCreateItemResultSchema>;
