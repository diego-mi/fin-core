import { z } from "zod";
import { LoginUserResultSchema } from "./LoginUserResult.schema";

export const LoginUserResultApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": LoginUserResultSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type LoginUserResultApiResponse = z.infer<typeof LoginUserResultApiResponseSchema>;
