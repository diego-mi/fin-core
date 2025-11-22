import { z } from "zod";

export const UpdateRecurringTransactionResultSchema = z.object({
  "recurringTransactionId": z.string().optional(),
  "description": z.string().nullable().optional(),
  "amount": z.number().optional(),
  "currency": z.string().nullable().optional(),
  "categoryId": z.string().nullable().optional(),
  "isMandatory": z.boolean().optional(),
  "mandatoryReason": z.string().nullable().optional(),
  "updatedAt": z.string().nullable().optional()
});

export type UpdateRecurringTransactionResult = z.infer<typeof UpdateRecurringTransactionResultSchema>;
