import { z } from "zod";
export const UpdateTransactionTypeResultSchema = z.object({
    "transactionTypeId": z.string().optional(),
    "name": z.string().nullable().optional(),
    "description": z.string().nullable().optional(),
    "color": z.string().nullable().optional(),
    "icon": z.string().nullable().optional(),
    "updatedAt": z.string().nullable().optional()
});
//# sourceMappingURL=UpdateTransactionTypeResult.schema.js.map