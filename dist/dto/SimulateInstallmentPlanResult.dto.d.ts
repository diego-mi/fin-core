import type { Currency } from "./Currency.dto";
import type { InstallmentSimulationItem } from "./InstallmentSimulationItem.dto";
export type SimulateInstallmentPlanResult = {
    totalAmount?: number;
    currency?: Currency;
    totalInterest?: number;
    totalPrincipal?: number;
    installments?: InstallmentSimulationItem[];
};
//# sourceMappingURL=SimulateInstallmentPlanResult.dto.d.ts.map