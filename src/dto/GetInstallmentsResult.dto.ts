import type { GetInstallmentsInstallmentDto } from "./GetInstallmentsInstallmentDto.dto";

export type GetInstallmentsResult = {
  installmentPlanId?: string;
  installments?: GetInstallmentsInstallmentDto[];
};
