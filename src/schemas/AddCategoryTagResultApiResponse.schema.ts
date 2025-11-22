import { z } from "zod";
import { AddCategoryTagResultSchema } from "./AddCategoryTagResult.schema";

export const AddCategoryTagResultApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": AddCategoryTagResultSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type AddCategoryTagResultApiResponse = z.infer<typeof AddCategoryTagResultApiResponseSchema>;
