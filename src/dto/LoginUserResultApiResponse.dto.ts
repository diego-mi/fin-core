import type { LoginUserResult } from "./LoginUserResult.dto";

export type LoginUserResultApiResponse = {
  success?: boolean;
  data?: LoginUserResult;
  notifications?: any;
};
