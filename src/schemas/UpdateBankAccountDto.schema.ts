import { z } from "zod";

export const UpdateBankAccountDtoSchema = z.object({
  "name": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "bankName": z.string().nullable().optional(),
  "agency": z.string().nullable().optional(),
  "accountNumber": z.string().nullable().optional(),
  "currency": z.string().nullable().optional(),
  "initialBalance": z.number().nullable().optional()
});

export type UpdateBankAccountDto = z.infer<typeof UpdateBankAccountDtoSchema>;
