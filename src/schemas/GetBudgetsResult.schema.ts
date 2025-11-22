import { z } from "zod";
import { BudgetDtoSchema } from "./BudgetDto.schema";

export const GetBudgetsResultSchema = z.object({
  "budgets": z.array(BudgetDtoSchema).nullable().optional(),
  "totalCount": z.number().optional(),
  "page": z.number().optional(),
  "pageSize": z.number().optional(),
  "totalPages": z.number().optional()
});

export type GetBudgetsResult = z.infer<typeof GetBudgetsResultSchema>;
