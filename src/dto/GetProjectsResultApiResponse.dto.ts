import type { GetProjectsResult } from "./GetProjectsResult.dto";

export type GetProjectsResultApiResponse = {
  success?: boolean;
  data?: GetProjectsResult;
  notifications?: any;
};
