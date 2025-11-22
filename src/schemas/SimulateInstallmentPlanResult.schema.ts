import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";
import { InstallmentSimulationItemSchema } from "./InstallmentSimulationItem.schema";

export const SimulateInstallmentPlanResultSchema = z.object({
  "totalAmount": z.number().optional(),
  "currency": CurrencySchema.optional(),
  "totalInterest": z.number().optional(),
  "totalPrincipal": z.number().optional(),
  "installments": z.array(InstallmentSimulationItemSchema).nullable().optional()
});

export type SimulateInstallmentPlanResult = z.infer<typeof SimulateInstallmentPlanResultSchema>;
