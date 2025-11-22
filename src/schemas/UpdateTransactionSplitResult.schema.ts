import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";

export const UpdateTransactionSplitResultSchema = z.object({
  "splitId": z.string().optional(),
  "transactionId": z.string().optional(),
  "amount": z.number().optional(),
  "currency": CurrencySchema.optional(),
  "categoryId": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "order": z.number().optional()
});

export type UpdateTransactionSplitResult = z.infer<typeof UpdateTransactionSplitResultSchema>;
