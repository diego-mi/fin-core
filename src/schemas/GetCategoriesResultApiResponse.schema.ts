import { z } from "zod";
import { GetCategoriesResultSchema } from "./GetCategoriesResult.schema";

export const GetCategoriesResultApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": GetCategoriesResultSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type GetCategoriesResultApiResponse = z.infer<typeof GetCategoriesResultApiResponseSchema>;
