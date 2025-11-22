import { z } from "zod";

export const CreateTransactionDtoSchema = z.object({
  "amount": z.number().optional(),
  "currency": z.string().nullable().optional(),
  "date": z.string().optional(),
  "description": z.string().nullable().optional(),
  "categoryId": z.string().nullable().optional(),
  "transactionTypeId": z.string().optional(),
  "bankAccountId": z.string().optional(),
  "projectId": z.string().optional(),
  "status": z.string().nullable().optional()
});

export type CreateTransactionDto = z.infer<typeof CreateTransactionDtoSchema>;
