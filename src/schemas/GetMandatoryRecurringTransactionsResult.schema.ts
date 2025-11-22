import { z } from "zod";
import { RecurringTransactionDtoSchema } from "./RecurringTransactionDto.schema";

export const GetMandatoryRecurringTransactionsResultSchema = z.object({
  "projectId": z.string().optional(),
  "transactions": z.array(RecurringTransactionDtoSchema).nullable().optional()
});

export type GetMandatoryRecurringTransactionsResult = z.infer<typeof GetMandatoryRecurringTransactionsResultSchema>;
