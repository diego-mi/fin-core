import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";

export const GetTransactionSplitItemResultSchema = z.object({
  "splitId": z.string().optional(),
  "amount": z.number().optional(),
  "currency": CurrencySchema.optional(),
  "categoryId": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "order": z.number().optional()
});

export type GetTransactionSplitItemResult = z.infer<typeof GetTransactionSplitItemResultSchema>;
