import { z } from "zod";
import { BudgetUpdateItemResultSchema } from "./BudgetUpdateItemResult.schema";
export const UpdateBudgetsBatchResultSchema = z.object({
    "updatedCount": z.number().optional(),
    "updatedBudgets": z.array(BudgetUpdateItemResultSchema).nullable().optional()
});
//# sourceMappingURL=UpdateBudgetsBatchResult.schema.js.map