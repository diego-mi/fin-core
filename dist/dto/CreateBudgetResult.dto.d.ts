import type { Currency } from "./Currency.dto";
import type { BudgetCalculationMethod } from "./BudgetCalculationMethod.dto";
export type CreateBudgetResult = {
    budgetId?: string;
    categoryId?: string;
    projectId?: string;
    amount?: number;
    currency?: Currency;
    method?: BudgetCalculationMethod;
    startDate?: string;
    endDate?: string;
};
//# sourceMappingURL=CreateBudgetResult.dto.d.ts.map