import { z } from "zod";

export const AnticipateInstallmentRequestSchema = z.object({
  "anticipatedInstallmentNumbers": z.array(z.number()).nullable().optional(),
  "recalculateInterest": z.boolean().optional()
});

export type AnticipateInstallmentRequest = z.infer<typeof AnticipateInstallmentRequestSchema>;
