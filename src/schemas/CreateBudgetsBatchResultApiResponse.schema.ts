import { z } from "zod";
import { CreateBudgetsBatchResultSchema } from "./CreateBudgetsBatchResult.schema";

export const CreateBudgetsBatchResultApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": CreateBudgetsBatchResultSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type CreateBudgetsBatchResultApiResponse = z.infer<typeof CreateBudgetsBatchResultApiResponseSchema>;
