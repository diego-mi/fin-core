import { z } from "zod";
import { UpdateBudgetsBatchResultSchema } from "./UpdateBudgetsBatchResult.schema";
export const UpdateBudgetsBatchResultApiResponseSchema = z.object({
    "success": z.boolean().optional(),
    "data": UpdateBudgetsBatchResultSchema.optional(),
    "notifications": z.any().nullable().optional()
});
//# sourceMappingURL=UpdateBudgetsBatchResultApiResponse.schema.js.map