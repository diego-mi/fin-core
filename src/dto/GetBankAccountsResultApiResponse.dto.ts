import type { GetBankAccountsResult } from "./GetBankAccountsResult.dto";

export type GetBankAccountsResultApiResponse = {
  success?: boolean;
  data?: GetBankAccountsResult;
  notifications?: any;
};
