import { z } from "zod";

export const AddSplitToTransactionDtoSchema = z.object({
  "amount": z.number().optional(),
  "categoryId": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "order": z.number().optional()
});

export type AddSplitToTransactionDto = z.infer<typeof AddSplitToTransactionDtoSchema>;
