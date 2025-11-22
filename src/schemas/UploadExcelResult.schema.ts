import { z } from "zod";

export const UploadExcelResultSchema = z.object({
  "importAttemptId": z.string().optional(),
  "status": z.string().nullable().optional(),
  "message": z.string().nullable().optional()
});

export type UploadExcelResult = z.infer<typeof UploadExcelResultSchema>;
