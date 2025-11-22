import { z } from "zod";
export const BudgetCreateItemResultSchema = z.object({
    "budgetId": z.string().nullable().optional(),
    "categoryId": z.string().optional(),
    "success": z.boolean().optional(),
    "error": z.string().nullable().optional()
});
//# sourceMappingURL=BudgetCreateItemResult.schema.js.map