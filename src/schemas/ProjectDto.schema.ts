import { z } from "zod";

export const ProjectDtoSchema = z.object({
  "id": z.string().optional(),
  "name": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "currency": z.string().nullable().optional(),
  "isActive": z.boolean().optional(),
  "createdAt": z.string().optional(),
  "updatedAt": z.string().nullable().optional()
});

export type ProjectDto = z.infer<typeof ProjectDtoSchema>;
