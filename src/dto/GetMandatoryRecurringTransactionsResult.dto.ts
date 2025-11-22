import type { RecurringTransactionDto } from "./RecurringTransactionDto.dto";

export type GetMandatoryRecurringTransactionsResult = {
  projectId?: string;
  transactions?: RecurringTransactionDto[];
};
