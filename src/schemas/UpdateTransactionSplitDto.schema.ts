import { z } from "zod";

export const UpdateTransactionSplitDtoSchema = z.object({
  "amount": z.number().nullable().optional(),
  "categoryId": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "order": z.number().nullable().optional()
});

export type UpdateTransactionSplitDto = z.infer<typeof UpdateTransactionSplitDtoSchema>;
