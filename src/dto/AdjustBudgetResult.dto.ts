export type AdjustBudgetResult = {
  budgetId?: string;
  previousAmount?: number;
  newAmount?: number;
  adjustmentAmount?: number;
  reason?: string;
};
