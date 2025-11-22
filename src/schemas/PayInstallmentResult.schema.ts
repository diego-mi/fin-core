import { z } from "zod";

export const PayInstallmentResultSchema = z.object({
  "installmentId": z.string().optional(),
  "number": z.number().optional(),
  "paidAmount": z.number().optional(),
  "paidAt": z.string().optional()
});

export type PayInstallmentResult = z.infer<typeof PayInstallmentResultSchema>;
