import { z } from "zod";

export const ConfirmImportDtoSchema = z.object({
  "transactionIdsToImport": z.array(z.string()).nullable().optional(),
  "transactionIdsToReject": z.array(z.string()).nullable().optional()
});

export type ConfirmImportDto = z.infer<typeof ConfirmImportDtoSchema>;
