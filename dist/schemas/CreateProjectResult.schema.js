import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";
export const CreateProjectResultSchema = z.object({
    "projectId": z.string().optional(),
    "name": z.string().nullable().optional(),
    "description": z.string().nullable().optional(),
    "currency": CurrencySchema.optional(),
    "createdAt": z.string().optional()
});
//# sourceMappingURL=CreateProjectResult.schema.js.map