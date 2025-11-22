import { z } from "zod";

export const CreateBankAccountDtoSchema = z.object({
  "projectId": z.string().optional(),
  "name": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "bankName": z.string().nullable().optional(),
  "agency": z.string().nullable().optional(),
  "accountNumber": z.string().nullable().optional(),
  "currency": z.string().nullable().optional(),
  "initialBalance": z.number().optional()
});

export type CreateBankAccountDto = z.infer<typeof CreateBankAccountDtoSchema>;
