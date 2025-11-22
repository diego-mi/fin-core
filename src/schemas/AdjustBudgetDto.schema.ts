import { z } from "zod";

export const AdjustBudgetDtoSchema = z.object({
  "adjustmentAmount": z.number().optional(),
  "reason": z.string().nullable().optional()
});

export type AdjustBudgetDto = z.infer<typeof AdjustBudgetDtoSchema>;
