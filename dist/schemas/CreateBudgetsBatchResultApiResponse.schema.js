import { z } from "zod";
import { CreateBudgetsBatchResultSchema } from "./CreateBudgetsBatchResult.schema";
export const CreateBudgetsBatchResultApiResponseSchema = z.object({
    "success": z.boolean().optional(),
    "data": CreateBudgetsBatchResultSchema.optional(),
    "notifications": z.any().nullable().optional()
});
//# sourceMappingURL=CreateBudgetsBatchResultApiResponse.schema.js.map