import { z } from "zod";

export const CreateTransactionTypeResultSchema = z.object({
  "transactionTypeId": z.string().optional(),
  "name": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "color": z.string().nullable().optional(),
  "icon": z.string().nullable().optional(),
  "createdAt": z.string().optional()
});

export type CreateTransactionTypeResult = z.infer<typeof CreateTransactionTypeResultSchema>;
