import type { AnticipatedInstallmentItem } from "./AnticipatedInstallmentItem.dto";

export type AnticipateInstallmentResult = {
  installmentPlanId?: string;
  anticipatedCount?: number;
  totalInterestSaved?: number;
  anticipatedInstallments?: AnticipatedInstallmentItem[];
};
