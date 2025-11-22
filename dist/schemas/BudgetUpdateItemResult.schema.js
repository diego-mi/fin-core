import { z } from "zod";
export const BudgetUpdateItemResultSchema = z.object({
    "budgetId": z.string().optional(),
    "newAmount": z.number().optional(),
    "success": z.boolean().optional(),
    "error": z.string().nullable().optional()
});
//# sourceMappingURL=BudgetUpdateItemResult.schema.js.map