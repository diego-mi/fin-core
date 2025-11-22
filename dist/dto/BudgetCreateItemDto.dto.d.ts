import type { BudgetCalculationMethod } from "./BudgetCalculationMethod.dto";
export type BudgetCreateItemDto = {
    categoryId?: string;
    amount?: number;
    currency?: string;
    method?: BudgetCalculationMethod;
    startDate?: string;
    endDate?: string;
    averageMonths?: number;
    incomePercentage?: number;
};
//# sourceMappingURL=BudgetCreateItemDto.dto.d.ts.map