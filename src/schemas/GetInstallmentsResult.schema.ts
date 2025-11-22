import { z } from "zod";
import { GetInstallmentsInstallmentDtoSchema } from "./GetInstallmentsInstallmentDto.schema";

export const GetInstallmentsResultSchema = z.object({
  "installmentPlanId": z.string().optional(),
  "installments": z.array(GetInstallmentsInstallmentDtoSchema).nullable().optional()
});

export type GetInstallmentsResult = z.infer<typeof GetInstallmentsResultSchema>;
