import type { UpdateBankAccountResult } from "./UpdateBankAccountResult.dto";

export type UpdateBankAccountResultApiResponse = {
  success?: boolean;
  data?: UpdateBankAccountResult;
  notifications?: any;
};
