import { z } from "zod";

export const UpdateBankAccountResultSchema = z.object({
  "id": z.string().optional(),
  "name": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "bankName": z.string().nullable().optional(),
  "agency": z.string().nullable().optional(),
  "accountNumber": z.string().nullable().optional(),
  "currency": z.string().nullable().optional(),
  "initialBalance": z.number().optional(),
  "projectId": z.string().optional(),
  "isActive": z.boolean().optional(),
  "createdAt": z.string().optional(),
  "updatedAt": z.string().nullable().optional()
});

export type UpdateBankAccountResult = z.infer<typeof UpdateBankAccountResultSchema>;
