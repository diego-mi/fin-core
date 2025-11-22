import type { BudgetUpdateItemDto } from "./BudgetUpdateItemDto.dto";

export type UpdateBudgetsBatchDto = {
  year?: number;
  month?: number;
  budgets?: BudgetUpdateItemDto[];
};
