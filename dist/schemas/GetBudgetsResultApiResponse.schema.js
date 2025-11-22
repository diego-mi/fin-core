import { z } from "zod";
import { GetBudgetsResultSchema } from "./GetBudgetsResult.schema";
export const GetBudgetsResultApiResponseSchema = z.object({
    "success": z.boolean().optional(),
    "data": GetBudgetsResultSchema.optional(),
    "notifications": z.any().nullable().optional()
});
//# sourceMappingURL=GetBudgetsResultApiResponse.schema.js.map