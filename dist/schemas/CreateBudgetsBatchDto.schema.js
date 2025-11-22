import { z } from "zod";
import { BudgetCreateItemDtoSchema } from "./BudgetCreateItemDto.schema";
export const CreateBudgetsBatchDtoSchema = z.object({
    "budgets": z.array(BudgetCreateItemDtoSchema).nullable().optional()
});
//# sourceMappingURL=CreateBudgetsBatchDto.schema.js.map