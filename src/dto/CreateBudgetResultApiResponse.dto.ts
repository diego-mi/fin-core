import type { CreateBudgetResult } from "./CreateBudgetResult.dto";

export type CreateBudgetResultApiResponse = {
  success?: boolean;
  data?: CreateBudgetResult;
  notifications?: any;
};
