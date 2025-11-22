import { z } from "zod";
import { CategoryDtoSchema } from "./CategoryDto.schema";

export const CategoryDtoApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": CategoryDtoSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type CategoryDtoApiResponse = z.infer<typeof CategoryDtoApiResponseSchema>;
