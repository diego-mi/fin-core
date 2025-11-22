import { z } from "zod";
import { UpdateBankAccountResultSchema } from "./UpdateBankAccountResult.schema";
export const UpdateBankAccountResultApiResponseSchema = z.object({
    "success": z.boolean().optional(),
    "data": UpdateBankAccountResultSchema.optional(),
    "notifications": z.any().nullable().optional()
});
//# sourceMappingURL=UpdateBankAccountResultApiResponse.schema.js.map