import { z } from "zod";
import { ImportedTransactionPreviewSchema } from "./ImportedTransactionPreview.schema";

export const ConfirmImportResultSchema = z.object({
  "importAttemptId": z.string().optional(),
  "status": z.string().nullable().optional(),
  "message": z.string().nullable().optional(),
  "importedCount": z.number().optional(),
  "rejectedCount": z.number().optional(),
  "errorsCount": z.number().optional(),
  "transactions": z.array(ImportedTransactionPreviewSchema).nullable().optional()
});

export type ConfirmImportResult = z.infer<typeof ConfirmImportResultSchema>;
