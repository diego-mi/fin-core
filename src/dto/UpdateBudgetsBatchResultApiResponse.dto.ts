import type { UpdateBudgetsBatchResult } from "./UpdateBudgetsBatchResult.dto";

export type UpdateBudgetsBatchResultApiResponse = {
  success?: boolean;
  data?: UpdateBudgetsBatchResult;
  notifications?: any;
};
