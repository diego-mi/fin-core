import { z } from "zod";
import { CategoryDtoSchema } from "./CategoryDto.schema";

export const GetCategoriesResultSchema = z.object({
  "categories": z.array(CategoryDtoSchema).nullable().optional(),
  "totalCount": z.number().optional(),
  "page": z.number().optional(),
  "pageSize": z.number().optional(),
  "totalPages": z.number().optional()
});

export type GetCategoriesResult = z.infer<typeof GetCategoriesResultSchema>;
