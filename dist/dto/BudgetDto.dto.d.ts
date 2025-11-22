import type { Currency } from "./Currency.dto";
import type { BudgetCalculationMethod } from "./BudgetCalculationMethod.dto";
export type BudgetDto = {
    budgetId?: string;
    categoryId?: string;
    projectId?: string;
    amount?: number;
    currency?: Currency;
    method?: BudgetCalculationMethod;
    startDate?: string;
    endDate?: string;
    averageMonths?: number;
    incomePercentage?: number;
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
    actualSpent?: number;
};
//# sourceMappingURL=BudgetDto.dto.d.ts.map