import { z } from "zod";
export const ConfirmImportDtoSchema = z.object({
    "transactionIdsToImport": z.array(z.string()).nullable().optional(),
    "transactionIdsToReject": z.array(z.string()).nullable().optional()
});
//# sourceMappingURL=ConfirmImportDto.schema.js.map