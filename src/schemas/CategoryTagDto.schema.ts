import { z } from "zod";

export const CategoryTagDtoSchema = z.object({
  "id": z.string().optional(),
  "name": z.string().nullable().optional(),
  "createdAt": z.string().optional()
});

export type CategoryTagDto = z.infer<typeof CategoryTagDtoSchema>;
