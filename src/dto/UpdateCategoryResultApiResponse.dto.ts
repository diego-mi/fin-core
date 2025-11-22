import type { UpdateCategoryResult } from "./UpdateCategoryResult.dto";

export type UpdateCategoryResultApiResponse = {
  success?: boolean;
  data?: UpdateCategoryResult;
  notifications?: any;
};
