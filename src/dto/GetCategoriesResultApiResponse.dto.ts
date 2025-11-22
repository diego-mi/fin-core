import type { GetCategoriesResult } from "./GetCategoriesResult.dto";

export type GetCategoriesResultApiResponse = {
  success?: boolean;
  data?: GetCategoriesResult;
  notifications?: any;
};
