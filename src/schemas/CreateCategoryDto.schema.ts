import { z } from "zod";

export const CreateCategoryDtoSchema = z.object({
  "projectId": z.string().optional(),
  "name": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "color": z.string().nullable().optional(),
  "icon": z.string().nullable().optional()
});

export type CreateCategoryDto = z.infer<typeof CreateCategoryDtoSchema>;
