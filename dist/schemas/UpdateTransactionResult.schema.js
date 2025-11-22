import { z } from "zod";
export const UpdateTransactionResultSchema = z.object({
    "id": z.string().optional(),
    "amount": z.number().optional(),
    "currency": z.string().nullable().optional(),
    "date": z.string().optional(),
    "description": z.string().nullable().optional(),
    "categoryId": z.string().nullable().optional(),
    "categoryName": z.string().nullable().optional(),
    "transactionTypeId": z.string().optional(),
    "transactionTypeName": z.string().nullable().optional(),
    "bankAccountId": z.string().optional(),
    "bankAccountName": z.string().nullable().optional(),
    "projectId": z.string().optional(),
    "status": z.string().nullable().optional(),
    "isActive": z.boolean().optional(),
    "createdAt": z.string().optional(),
    "updatedAt": z.string().nullable().optional()
});
//# sourceMappingURL=UpdateTransactionResult.schema.js.map