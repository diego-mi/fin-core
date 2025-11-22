import { z } from "zod";

export const UpdateRecurringTransactionDtoSchema = z.object({
  "description": z.string().nullable().optional(),
  "amount": z.number().nullable().optional(),
  "currency": z.string().nullable().optional(),
  "categoryId": z.string().nullable().optional(),
  "isMandatory": z.boolean().nullable().optional(),
  "mandatoryReason": z.string().nullable().optional()
});

export type UpdateRecurringTransactionDto = z.infer<typeof UpdateRecurringTransactionDtoSchema>;
