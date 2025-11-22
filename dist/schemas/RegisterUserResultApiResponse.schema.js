import { z } from "zod";
import { RegisterUserResultSchema } from "./RegisterUserResult.schema";
export const RegisterUserResultApiResponseSchema = z.object({
    "success": z.boolean().optional(),
    "data": RegisterUserResultSchema.optional(),
    "notifications": z.any().nullable().optional()
});
//# sourceMappingURL=RegisterUserResultApiResponse.schema.js.map