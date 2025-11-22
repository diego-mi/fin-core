import type { CreateCategoryResult } from "./CreateCategoryResult.dto";

export type CreateCategoryResultApiResponse = {
  success?: boolean;
  data?: CreateCategoryResult;
  notifications?: any;
};
