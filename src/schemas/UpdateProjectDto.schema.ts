import { z } from "zod";

export const UpdateProjectDtoSchema = z.object({
  "name": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "currency": z.string().nullable().optional()
});

export type UpdateProjectDto = z.infer<typeof UpdateProjectDtoSchema>;
