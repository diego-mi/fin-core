import { z } from "zod";
import { UpdateCategoryResultSchema } from "./UpdateCategoryResult.schema";
export const UpdateCategoryResultApiResponseSchema = z.object({
    "success": z.boolean().optional(),
    "data": UpdateCategoryResultSchema.optional(),
    "notifications": z.any().nullable().optional()
});
//# sourceMappingURL=UpdateCategoryResultApiResponse.schema.js.map