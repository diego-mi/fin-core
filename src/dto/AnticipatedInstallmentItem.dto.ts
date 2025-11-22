export type AnticipatedInstallmentItem = {
  installmentId?: string;
  number?: number;
  originalTotalAmount?: number;
  paidAmount?: number;
  interestSaved?: number;
  paidAt?: string;
};
