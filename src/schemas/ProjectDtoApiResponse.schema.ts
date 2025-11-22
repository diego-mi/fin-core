import { z } from "zod";
import { ProjectDtoSchema } from "./ProjectDto.schema";

export const ProjectDtoApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": ProjectDtoSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type ProjectDtoApiResponse = z.infer<typeof ProjectDtoApiResponseSchema>;
