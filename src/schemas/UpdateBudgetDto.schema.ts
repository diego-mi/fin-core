import { z } from "zod";

export const UpdateBudgetDtoSchema = z.object({
  "amount": z.number().nullable().optional(),
  "currency": z.string().nullable().optional(),
  "startDate": z.string().nullable().optional(),
  "endDate": z.string().nullable().optional()
});

export type UpdateBudgetDto = z.infer<typeof UpdateBudgetDtoSchema>;
