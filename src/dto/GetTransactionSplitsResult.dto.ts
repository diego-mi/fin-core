import type { GetTransactionSplitItemResult } from "./GetTransactionSplitItemResult.dto";

export type GetTransactionSplitsResult = {
  transactionId?: string;
  splits?: GetTransactionSplitItemResult[];
};
