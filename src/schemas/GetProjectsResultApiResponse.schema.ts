import { z } from "zod";
import { GetProjectsResultSchema } from "./GetProjectsResult.schema";

export const GetProjectsResultApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": GetProjectsResultSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type GetProjectsResultApiResponse = z.infer<typeof GetProjectsResultApiResponseSchema>;
