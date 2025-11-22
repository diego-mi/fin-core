import type { BudgetCreateItemDto } from "./BudgetCreateItemDto.dto";

export type CreateBudgetsBatchDto = {
  budgets?: BudgetCreateItemDto[];
};
