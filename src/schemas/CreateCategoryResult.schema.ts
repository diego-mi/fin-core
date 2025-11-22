import { z } from "zod";

export const CreateCategoryResultSchema = z.object({
  "categoryId": z.string().optional(),
  "name": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "color": z.string().nullable().optional(),
  "icon": z.string().nullable().optional(),
  "projectId": z.string().optional(),
  "createdAt": z.string().optional()
});

export type CreateCategoryResult = z.infer<typeof CreateCategoryResultSchema>;
