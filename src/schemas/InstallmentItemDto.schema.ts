import { z } from "zod";

export const InstallmentItemDtoSchema = z.object({
  "number": z.number().optional(),
  "dueDate": z.string().optional(),
  "principalAmount": z.number().optional(),
  "interestAmount": z.number().optional(),
  "totalAmount": z.number().optional()
});

export type InstallmentItemDto = z.infer<typeof InstallmentItemDtoSchema>;
