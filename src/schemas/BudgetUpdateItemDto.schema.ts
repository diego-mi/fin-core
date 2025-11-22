import { z } from "zod";

export const BudgetUpdateItemDtoSchema = z.object({
  "budgetId": z.string().optional(),
  "amount": z.number().nullable().optional(),
  "currency": z.string().nullable().optional()
});

export type BudgetUpdateItemDto = z.infer<typeof BudgetUpdateItemDtoSchema>;
