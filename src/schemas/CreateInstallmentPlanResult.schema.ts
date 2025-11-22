import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";

export const CreateInstallmentPlanResultSchema = z.object({
  "installmentPlanId": z.string().optional(),
  "transactionId": z.string().optional(),
  "totalAmount": z.number().optional(),
  "currency": CurrencySchema.optional(),
  "installmentCount": z.number().optional()
});

export type CreateInstallmentPlanResult = z.infer<typeof CreateInstallmentPlanResultSchema>;
