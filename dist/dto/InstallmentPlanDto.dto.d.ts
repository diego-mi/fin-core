import type { Currency } from "./Currency.dto";
import type { InstallmentPlanInstallmentDto } from "./InstallmentPlanInstallmentDto.dto";
export type InstallmentPlanDto = {
    id?: string;
    transactionId?: string;
    totalAmount?: number;
    currency?: Currency;
    interestRate?: number;
    interestRateType?: string;
    installmentCount?: number;
    calculationMethod?: string;
    startDate?: string;
    gracePeriod?: number;
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
    installments?: InstallmentPlanInstallmentDto[];
};
//# sourceMappingURL=InstallmentPlanDto.dto.d.ts.map