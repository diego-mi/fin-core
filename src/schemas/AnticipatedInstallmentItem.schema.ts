import { z } from "zod";

export const AnticipatedInstallmentItemSchema = z.object({
  "installmentId": z.string().optional(),
  "number": z.number().optional(),
  "originalTotalAmount": z.number().optional(),
  "paidAmount": z.number().optional(),
  "interestSaved": z.number().optional(),
  "paidAt": z.string().optional()
});

export type AnticipatedInstallmentItem = z.infer<typeof AnticipatedInstallmentItemSchema>;
