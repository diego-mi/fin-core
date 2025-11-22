import { z } from "zod";

export const UpdateCategoryResultSchema = z.object({
  "categoryId": z.string().optional(),
  "name": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "color": z.string().nullable().optional(),
  "icon": z.string().nullable().optional(),
  "updatedAt": z.string().nullable().optional()
});

export type UpdateCategoryResult = z.infer<typeof UpdateCategoryResultSchema>;
