import type { Currency } from "./Currency.dto";
import type { BudgetCalculationMethod } from "./BudgetCalculationMethod.dto";

export type ApplyBudgetMethodResult = {
  budgetId?: string;
  newAmount?: number;
  currency?: Currency;
  method?: BudgetCalculationMethod;
};
