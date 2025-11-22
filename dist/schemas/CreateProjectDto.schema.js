import { z } from "zod";
export const CreateProjectDtoSchema = z.object({
    "name": z.string().nullable().optional(),
    "description": z.string().nullable().optional(),
    "currency": z.string().nullable().optional()
});
//# sourceMappingURL=CreateProjectDto.schema.js.map