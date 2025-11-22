export type CreateBankAccountDto = {
  projectId?: string;
  name?: string;
  description?: string;
  bankName?: string;
  agency?: string;
  accountNumber?: string;
  currency?: string;
  initialBalance?: number;
};
