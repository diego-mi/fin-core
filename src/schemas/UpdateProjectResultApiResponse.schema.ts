import { z } from "zod";
import { UpdateProjectResultSchema } from "./UpdateProjectResult.schema";

export const UpdateProjectResultApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": UpdateProjectResultSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type UpdateProjectResultApiResponse = z.infer<typeof UpdateProjectResultApiResponseSchema>;
