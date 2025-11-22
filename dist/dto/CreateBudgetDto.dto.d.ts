import type { BudgetCalculationMethod } from "./BudgetCalculationMethod.dto";
export type CreateBudgetDto = {
    categoryId?: string;
    projectId?: string;
    amount?: number;
    currency?: string;
    method?: BudgetCalculationMethod;
    startDate?: string;
    endDate?: string;
    averageMonths?: number;
    incomePercentage?: number;
};
//# sourceMappingURL=CreateBudgetDto.dto.d.ts.map