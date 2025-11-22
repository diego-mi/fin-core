import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";
import { BudgetCalculationMethodSchema } from "./BudgetCalculationMethod.schema";
export const BudgetDtoSchema = z.object({
    "budgetId": z.string().optional(),
    "categoryId": z.string().optional(),
    "projectId": z.string().optional(),
    "amount": z.number().optional(),
    "currency": CurrencySchema.optional(),
    "method": BudgetCalculationMethodSchema.optional(),
    "startDate": z.string().optional(),
    "endDate": z.string().nullable().optional(),
    "averageMonths": z.number().nullable().optional(),
    "incomePercentage": z.number().nullable().optional(),
    "isActive": z.boolean().optional(),
    "createdAt": z.string().optional(),
    "updatedAt": z.string().nullable().optional(),
    "actualSpent": z.number().optional()
});
//# sourceMappingURL=BudgetDto.schema.js.map