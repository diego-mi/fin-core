import type { Currency } from "./Currency.dto";
export type InstallmentPlanListItemDto = {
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
    paidInstallmentsCount?: number;
    pendingInstallmentsCount?: number;
    totalPaid?: number;
    remainingAmount?: number;
};
//# sourceMappingURL=InstallmentPlanListItemDto.dto.d.ts.map