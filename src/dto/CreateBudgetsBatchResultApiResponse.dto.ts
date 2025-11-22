import type { CreateBudgetsBatchResult } from "./CreateBudgetsBatchResult.dto";

export type CreateBudgetsBatchResultApiResponse = {
  success?: boolean;
  data?: CreateBudgetsBatchResult;
  notifications?: any;
};
