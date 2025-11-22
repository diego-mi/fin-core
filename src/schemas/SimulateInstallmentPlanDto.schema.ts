import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";
import { InterestRateTypeSchema } from "./InterestRateType.schema";
import { InstallmentCalculationMethodSchema } from "./InstallmentCalculationMethod.schema";

export const SimulateInstallmentPlanDtoSchema = z.object({
  "transactionId": z.string().optional(),
  "totalAmount": z.number().optional(),
  "currency": CurrencySchema.optional(),
  "interestRate": z.number().optional(),
  "interestRateType": InterestRateTypeSchema.optional(),
  "installmentCount": z.number().optional(),
  "calculationMethod": InstallmentCalculationMethodSchema.optional(),
  "startDate": z.string().optional(),
  "gracePeriod": z.number().nullable().optional()
});

export type SimulateInstallmentPlanDto = z.infer<typeof SimulateInstallmentPlanDtoSchema>;
