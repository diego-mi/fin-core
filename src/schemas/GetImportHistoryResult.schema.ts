import { z } from "zod";
import { ImportAttemptDtoSchema } from "./ImportAttemptDto.schema";

export const GetImportHistoryResultSchema = z.object({
  "importAttempts": z.array(ImportAttemptDtoSchema).nullable().optional(),
  "totalCount": z.number().optional(),
  "page": z.number().optional(),
  "pageSize": z.number().optional()
});

export type GetImportHistoryResult = z.infer<typeof GetImportHistoryResultSchema>;
