import { z } from "zod";
import { ImportStatusSchema } from "./ImportStatus.schema";

export const ImportedTransactionPreviewSchema = z.object({
  "id": z.string().optional(),
  "description": z.string().nullable().optional(),
  "amount": z.number().optional(),
  "date": z.string().optional(),
  "rawDescription": z.string().nullable().optional(),
  "rawAmount": z.string().nullable().optional(),
  "rawDate": z.string().nullable().optional(),
  "status": ImportStatusSchema.optional(),
  "transactionTypeId": z.string().nullable().optional(),
  "transactionTypeName": z.string().nullable().optional(),
  "categoryId": z.string().nullable().optional(),
  "categoryName": z.string().nullable().optional(),
  "isDuplicate": z.boolean().optional(),
  "duplicateTransactionId": z.string().nullable().optional()
});

export type ImportedTransactionPreview = z.infer<typeof ImportedTransactionPreviewSchema>;
