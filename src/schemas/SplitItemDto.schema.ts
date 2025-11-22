import { z } from "zod";

export const SplitItemDtoSchema = z.object({
  "amount": z.number().optional(),
  "categoryId": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "order": z.number().optional()
});

export type SplitItemDto = z.infer<typeof SplitItemDtoSchema>;
