import { z } from "zod";
import { UpdateBankAccountResultSchema } from "./UpdateBankAccountResult.schema";

export const UpdateBankAccountResultApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": UpdateBankAccountResultSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type UpdateBankAccountResultApiResponse = z.infer<typeof UpdateBankAccountResultApiResponseSchema>;
