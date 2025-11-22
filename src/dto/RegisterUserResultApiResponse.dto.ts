import type { RegisterUserResult } from "./RegisterUserResult.dto";

export type RegisterUserResultApiResponse = {
  success?: boolean;
  data?: RegisterUserResult;
  notifications?: any;
};
