import { z } from "zod";
import { BankAccountDtoSchema } from "./BankAccountDto.schema";

export const GetBankAccountsResultSchema = z.object({
  "bankAccounts": z.array(BankAccountDtoSchema).nullable().optional(),
  "totalCount": z.number().optional(),
  "page": z.number().optional(),
  "pageSize": z.number().optional(),
  "totalPages": z.number().optional()
});

export type GetBankAccountsResult = z.infer<typeof GetBankAccountsResultSchema>;
