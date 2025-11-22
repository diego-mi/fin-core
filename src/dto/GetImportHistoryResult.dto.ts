import type { ImportAttemptDto } from "./ImportAttemptDto.dto";

export type GetImportHistoryResult = {
  importAttempts?: ImportAttemptDto[];
  totalCount?: number;
  page?: number;
  pageSize?: number;
};
