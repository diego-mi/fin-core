import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";
import { BudgetCalculationMethodSchema } from "./BudgetCalculationMethod.schema";

export const CreateBudgetResultSchema = z.object({
  "budgetId": z.string().optional(),
  "categoryId": z.string().optional(),
  "projectId": z.string().optional(),
  "amount": z.number().optional(),
  "currency": CurrencySchema.optional(),
  "method": BudgetCalculationMethodSchema.optional(),
  "startDate": z.string().optional(),
  "endDate": z.string().nullable().optional()
});

export type CreateBudgetResult = z.infer<typeof CreateBudgetResultSchema>;
