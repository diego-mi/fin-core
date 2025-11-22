import { z } from "zod";
import { UpdateBudgetResultSchema } from "./UpdateBudgetResult.schema";
export const UpdateBudgetResultApiResponseSchema = z.object({
    "success": z.boolean().optional(),
    "data": UpdateBudgetResultSchema.optional(),
    "notifications": z.any().nullable().optional()
});
//# sourceMappingURL=UpdateBudgetResultApiResponse.schema.js.map