import { z } from "zod";
export const RecurringTransactionDtoSchema = z.object({
    "id": z.string().optional(),
    "description": z.string().nullable().optional(),
    "amount": z.number().optional(),
    "currency": z.string().nullable().optional(),
    "projectId": z.string().optional(),
    "transactionTypeId": z.string().optional(),
    "bankAccountId": z.string().optional(),
    "categoryId": z.string().nullable().optional(),
    "frequency": z.string().nullable().optional(),
    "startDate": z.string().optional(),
    "endDate": z.string().nullable().optional(),
    "nextOccurrenceDate": z.string().optional(),
    "isMandatory": z.boolean().optional(),
    "mandatoryReason": z.string().nullable().optional(),
    "isActive": z.boolean().optional(),
    "createdAt": z.string().optional(),
    "updatedAt": z.string().nullable().optional()
});
//# sourceMappingURL=RecurringTransactionDto.schema.js.map