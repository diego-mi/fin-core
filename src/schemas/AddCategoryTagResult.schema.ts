import { z } from "zod";

export const AddCategoryTagResultSchema = z.object({
  "tagId": z.string().optional(),
  "categoryId": z.string().optional(),
  "name": z.string().nullable().optional(),
  "createdAt": z.string().optional()
});

export type AddCategoryTagResult = z.infer<typeof AddCategoryTagResultSchema>;
