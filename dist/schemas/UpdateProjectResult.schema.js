import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";
export const UpdateProjectResultSchema = z.object({
    "projectId": z.string().optional(),
    "name": z.string().nullable().optional(),
    "description": z.string().nullable().optional(),
    "currency": CurrencySchema.optional(),
    "updatedAt": z.string().optional()
});
//# sourceMappingURL=UpdateProjectResult.schema.js.map