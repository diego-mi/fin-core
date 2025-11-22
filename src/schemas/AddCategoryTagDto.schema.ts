import { z } from "zod";

export const AddCategoryTagDtoSchema = z.object({
  "name": z.string().nullable().optional()
});

export type AddCategoryTagDto = z.infer<typeof AddCategoryTagDtoSchema>;
