import type { Currency } from "./Currency.dto";

export type GetTransactionSplitItemResult = {
  splitId?: string;
  amount?: number;
  currency?: Currency;
  categoryId?: string;
  description?: string;
  order?: number;
};
