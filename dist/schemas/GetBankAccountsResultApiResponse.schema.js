import { z } from "zod";
import { GetBankAccountsResultSchema } from "./GetBankAccountsResult.schema";
export const GetBankAccountsResultApiResponseSchema = z.object({
    "success": z.boolean().optional(),
    "data": GetBankAccountsResultSchema.optional(),
    "notifications": z.any().nullable().optional()
});
//# sourceMappingURL=GetBankAccountsResultApiResponse.schema.js.map