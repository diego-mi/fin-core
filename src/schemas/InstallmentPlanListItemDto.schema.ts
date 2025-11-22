import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";

export const InstallmentPlanListItemDtoSchema = z.object({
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
  "paidInstallmentsCount": z.number().optional(),
  "pendingInstallmentsCount": z.number().optional(),
  "totalPaid": z.number().optional(),
  "remainingAmount": z.number().optional()
});

export type InstallmentPlanListItemDto = z.infer<typeof InstallmentPlanListItemDtoSchema>;
