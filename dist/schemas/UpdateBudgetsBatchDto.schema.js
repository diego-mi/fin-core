import { z } from "zod";
import { BudgetUpdateItemDtoSchema } from "./BudgetUpdateItemDto.schema";
export const UpdateBudgetsBatchDtoSchema = z.object({
    "year": z.number().optional(),
    "month": z.number().optional(),
    "budgets": z.array(BudgetUpdateItemDtoSchema).nullable().optional()
});
//# sourceMappingURL=UpdateBudgetsBatchDto.schema.js.map