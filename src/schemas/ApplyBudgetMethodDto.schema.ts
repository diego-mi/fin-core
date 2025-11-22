import { z } from "zod";
import { BudgetCalculationMethodSchema } from "./BudgetCalculationMethod.schema";

export const ApplyBudgetMethodDtoSchema = z.object({
  "method": BudgetCalculationMethodSchema.optional(),
  "averageMonths": z.number().nullable().optional(),
  "incomePercentage": z.number().nullable().optional(),
  "referenceDate": z.string().nullable().optional()
});

export type ApplyBudgetMethodDto = z.infer<typeof ApplyBudgetMethodDtoSchema>;
