import { z } from "zod";

export const GetInstallmentsInstallmentDtoSchema = z.object({
  "id": z.string().optional(),
  "installmentPlanId": z.string().optional(),
  "number": z.number().optional(),
  "dueDate": z.string().optional(),
  "principalAmount": z.number().optional(),
  "interestAmount": z.number().optional(),
  "totalAmount": z.number().optional(),
  "remainingBalance": z.number().optional(),
  "status": z.string().nullable().optional(),
  "paidAt": z.string().nullable().optional(),
  "paidAmount": z.number().nullable().optional(),
  "isActive": z.boolean().optional(),
  "createdAt": z.string().optional(),
  "updatedAt": z.string().nullable().optional()
});

export type GetInstallmentsInstallmentDto = z.infer<typeof GetInstallmentsInstallmentDtoSchema>;
