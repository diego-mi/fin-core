import { z } from "zod";

export const TransactionTypeDtoSchema = z.object({
  "id": z.string().optional(),
  "name": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "color": z.string().nullable().optional(),
  "icon": z.string().nullable().optional(),
  "isActive": z.boolean().optional(),
  "createdAt": z.string().optional(),
  "updatedAt": z.string().nullable().optional()
});

export type TransactionTypeDto = z.infer<typeof TransactionTypeDtoSchema>;
