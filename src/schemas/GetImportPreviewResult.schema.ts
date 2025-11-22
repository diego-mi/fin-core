import { z } from "zod";
import { ImportedTransactionPreviewSchema } from "./ImportedTransactionPreview.schema";

export const GetImportPreviewResultSchema = z.object({
  "importAttemptId": z.string().optional(),
  "fileName": z.string().nullable().optional(),
  "totalTransactions": z.number().optional(),
  "importedCount": z.number().optional(),
  "duplicatesCount": z.number().optional(),
  "errorsCount": z.number().optional(),
  "detectedBankName": z.string().nullable().optional(),
  "transactions": z.array(ImportedTransactionPreviewSchema).nullable().optional()
});

export type GetImportPreviewResult = z.infer<typeof GetImportPreviewResultSchema>;
