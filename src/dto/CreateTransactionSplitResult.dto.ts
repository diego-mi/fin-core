import type { TransactionSplitItemResult } from "./TransactionSplitItemResult.dto";

export type CreateTransactionSplitResult = {
  transactionId?: string;
  splits?: TransactionSplitItemResult[];
};
