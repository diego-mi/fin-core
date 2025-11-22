import type { BudgetUpdateItemResult } from "./BudgetUpdateItemResult.dto";

export type UpdateBudgetsBatchResult = {
  updatedCount?: number;
  updatedBudgets?: BudgetUpdateItemResult[];
};
