import { z } from "zod";
export const UpdateCategoryDtoSchema = z.object({
    "name": z.string().nullable().optional(),
    "description": z.string().nullable().optional(),
    "color": z.string().nullable().optional(),
    "icon": z.string().nullable().optional()
});
//# sourceMappingURL=UpdateCategoryDto.schema.js.map