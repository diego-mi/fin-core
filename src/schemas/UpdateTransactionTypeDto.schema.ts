import { z } from "zod";

export const UpdateTransactionTypeDtoSchema = z.object({
  "name": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "color": z.string().nullable().optional(),
  "icon": z.string().nullable().optional()
});

export type UpdateTransactionTypeDto = z.infer<typeof UpdateTransactionTypeDtoSchema>;
