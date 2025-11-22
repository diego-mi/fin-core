import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";
import { InstallmentPlanInstallmentDtoSchema } from "./InstallmentPlanInstallmentDto.schema";
export const InstallmentPlanDtoSchema = z.object({
    "id": z.string().optional(),
    "transactionId": z.string().optional(),
    "totalAmount": z.number().optional(),
    "currency": CurrencySchema.optional(),
    "interestRate": z.number().optional(),
    "interestRateType": z.string().nullable().optional(),
    "installmentCount": z.number().optional(),
    "calculationMethod": z.string().nullable().optional(),
    "startDate": z.string().optional(),
    "gracePeriod": z.number().nullable().optional(),
    "isActive": z.boolean().optional(),
    "createdAt": z.string().optional(),
    "updatedAt": z.string().nullable().optional(),
    "installments": z.array(InstallmentPlanInstallmentDtoSchema).nullable().optional()
});
//# sourceMappingURL=InstallmentPlanDto.schema.js.map