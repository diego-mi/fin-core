import type { UpdateBudgetResult } from "./UpdateBudgetResult.dto";

export type UpdateBudgetResultApiResponse = {
  success?: boolean;
  data?: UpdateBudgetResult;
  notifications?: any;
};
