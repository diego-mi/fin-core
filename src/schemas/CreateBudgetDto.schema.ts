import { z } from "zod";
import { BudgetCalculationMethodSchema } from "./BudgetCalculationMethod.schema";

export const CreateBudgetDtoSchema = z.object({
  "categoryId": z.string().optional(),
  "projectId": z.string().optional(),
  "amount": z.number().optional(),
  "currency": z.string().nullable().optional(),
  "method": BudgetCalculationMethodSchema.optional(),
  "startDate": z.string().optional(),
  "endDate": z.string().nullable().optional(),
  "averageMonths": z.number().nullable().optional(),
  "incomePercentage": z.number().nullable().optional()
});

export type CreateBudgetDto = z.infer<typeof CreateBudgetDtoSchema>;
