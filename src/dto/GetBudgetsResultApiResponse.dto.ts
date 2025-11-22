import type { GetBudgetsResult } from "./GetBudgetsResult.dto";

export type GetBudgetsResultApiResponse = {
  success?: boolean;
  data?: GetBudgetsResult;
  notifications?: any;
};
