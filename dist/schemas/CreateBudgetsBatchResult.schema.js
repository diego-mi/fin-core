import { z } from "zod";
import { BudgetCreateItemResultSchema } from "./BudgetCreateItemResult.schema";
export const CreateBudgetsBatchResultSchema = z.object({
    "createdCount": z.number().optional(),
    "createdBudgets": z.array(BudgetCreateItemResultSchema).nullable().optional()
});
//# sourceMappingURL=CreateBudgetsBatchResult.schema.js.map