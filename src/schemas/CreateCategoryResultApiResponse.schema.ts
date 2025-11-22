import { z } from "zod";
import { CreateCategoryResultSchema } from "./CreateCategoryResult.schema";

export const CreateCategoryResultApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": CreateCategoryResultSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type CreateCategoryResultApiResponse = z.infer<typeof CreateCategoryResultApiResponseSchema>;
