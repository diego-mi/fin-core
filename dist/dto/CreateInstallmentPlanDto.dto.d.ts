import type { Currency } from "./Currency.dto";
import type { InterestRateType } from "./InterestRateType.dto";
import type { InstallmentCalculationMethod } from "./InstallmentCalculationMethod.dto";
import type { InstallmentItemDto } from "./InstallmentItemDto.dto";
export type CreateInstallmentPlanDto = {
    transactionId?: string;
    totalAmount?: number;
    currency?: Currency;
    interestRate?: number;
    interestRateType?: InterestRateType;
    installmentCount?: number;
    calculationMethod?: InstallmentCalculationMethod;
    startDate?: string;
    gracePeriod?: number;
    installments?: InstallmentItemDto[];
};
//# sourceMappingURL=CreateInstallmentPlanDto.dto.d.ts.map