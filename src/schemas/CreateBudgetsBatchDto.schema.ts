import { z } from "zod";
import { BudgetCreateItemDtoSchema } from "./BudgetCreateItemDto.schema";

export const CreateBudgetsBatchDtoSchema = z.object({
  "budgets": z.array(BudgetCreateItemDtoSchema).nullable().optional()
});

export type CreateBudgetsBatchDto = z.infer<typeof CreateBudgetsBatchDtoSchema>;
