import { z } from "zod";

export const UpdateTransactionDtoSchema = z.object({
  "amount": z.number().nullable().optional(),
  "currency": z.string().nullable().optional(),
  "date": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "categoryId": z.string().nullable().optional(),
  "transactionTypeId": z.string().nullable().optional(),
  "bankAccountId": z.string().nullable().optional(),
  "status": z.string().nullable().optional()
});

export type UpdateTransactionDto = z.infer<typeof UpdateTransactionDtoSchema>;
