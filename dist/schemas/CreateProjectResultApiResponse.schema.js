import { z } from "zod";
import { CreateProjectResultSchema } from "./CreateProjectResult.schema";
export const CreateProjectResultApiResponseSchema = z.object({
    "success": z.boolean().optional(),
    "data": CreateProjectResultSchema.optional(),
    "notifications": z.any().nullable().optional()
});
//# sourceMappingURL=CreateProjectResultApiResponse.schema.js.map