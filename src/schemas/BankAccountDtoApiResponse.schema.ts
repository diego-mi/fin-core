import { z } from "zod";
import { BankAccountDtoSchema } from "./BankAccountDto.schema";

export const BankAccountDtoApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": BankAccountDtoSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type BankAccountDtoApiResponse = z.infer<typeof BankAccountDtoApiResponseSchema>;
