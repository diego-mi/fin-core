import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";
import { BudgetCalculationMethodSchema } from "./BudgetCalculationMethod.schema";

export const ApplyBudgetMethodResultSchema = z.object({
  "budgetId": z.string().optional(),
  "newAmount": z.number().optional(),
  "currency": CurrencySchema.optional(),
  "method": BudgetCalculationMethodSchema.optional()
});

export type ApplyBudgetMethodResult = z.infer<typeof ApplyBudgetMethodResultSchema>;
