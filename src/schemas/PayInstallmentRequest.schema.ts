import { z } from "zod";

export const PayInstallmentRequestSchema = z.object({
  "paidAmount": z.number().nullable().optional(),
  "paidDate": z.string().nullable().optional()
});

export type PayInstallmentRequest = z.infer<typeof PayInstallmentRequestSchema>;
