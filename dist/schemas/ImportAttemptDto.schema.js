import { z } from "zod";
import { ImportStatusSchema } from "./ImportStatus.schema";
export const ImportAttemptDtoSchema = z.object({
    "id": z.string().optional(),
    "fileName": z.string().nullable().optional(),
    "totalTransactions": z.number().optional(),
    "importedCount": z.number().optional(),
    "duplicatesCount": z.number().optional(),
    "errorsCount": z.number().optional(),
    "status": ImportStatusSchema.optional(),
    "detectedBankName": z.string().nullable().optional(),
    "createdAt": z.string().optional()
});
//# sourceMappingURL=ImportAttemptDto.schema.js.map