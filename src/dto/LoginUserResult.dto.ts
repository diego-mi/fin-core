import type { UserInfo } from "./UserInfo.dto";

export type LoginUserResult = {
  token?: string;
  user?: UserInfo;
};
