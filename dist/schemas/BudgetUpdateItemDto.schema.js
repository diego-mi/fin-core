import { z } from "zod";
export const BudgetUpdateItemDtoSchema = z.object({
    "budgetId": z.string().optional(),
    "amount": z.number().nullable().optional(),
    "currency": z.string().nullable().optional()
});
//# sourceMappingURL=BudgetUpdateItemDto.schema.js.map