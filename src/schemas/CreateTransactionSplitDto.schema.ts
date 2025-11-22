import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";
import { TransactionStatusSchema } from "./TransactionStatus.schema";
import { SplitItemDtoSchema } from "./SplitItemDto.schema";

export const CreateTransactionSplitDtoSchema = z.object({
  "amount": z.number().optional(),
  "currency": CurrencySchema.optional(),
  "date": z.string().optional(),
  "description": z.string().nullable().optional(),
  "transactionTypeId": z.string().optional(),
  "bankAccountId": z.string().optional(),
  "projectId": z.string().optional(),
  "status": TransactionStatusSchema.optional(),
  "splits": z.array(SplitItemDtoSchema).nullable().optional()
});

export type CreateTransactionSplitDto = z.infer<typeof CreateTransactionSplitDtoSchema>;
