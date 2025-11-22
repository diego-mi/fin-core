import { z } from "zod";
import { CreateBudgetResultSchema } from "./CreateBudgetResult.schema";

export const CreateBudgetResultApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": CreateBudgetResultSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type CreateBudgetResultApiResponse = z.infer<typeof CreateBudgetResultApiResponseSchema>;
