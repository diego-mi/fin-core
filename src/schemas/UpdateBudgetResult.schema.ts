import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";

export const UpdateBudgetResultSchema = z.object({
  "budgetId": z.string().optional(),
  "amount": z.number().optional(),
  "currency": CurrencySchema.optional(),
  "startDate": z.string().optional(),
  "endDate": z.string().nullable().optional()
});

export type UpdateBudgetResult = z.infer<typeof UpdateBudgetResultSchema>;
