import type { BudgetCreateItemResult } from "./BudgetCreateItemResult.dto";

export type CreateBudgetsBatchResult = {
  createdCount?: number;
  createdBudgets?: BudgetCreateItemResult[];
};
