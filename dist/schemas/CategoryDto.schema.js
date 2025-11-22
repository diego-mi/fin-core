import { z } from "zod";
import { CategoryTagDtoSchema } from "./CategoryTagDto.schema";
export const CategoryDtoSchema = z.object({
    "id": z.string().optional(),
    "name": z.string().nullable().optional(),
    "description": z.string().nullable().optional(),
    "color": z.string().nullable().optional(),
    "icon": z.string().nullable().optional(),
    "projectId": z.string().optional(),
    "isActive": z.boolean().optional(),
    "createdAt": z.string().optional(),
    "updatedAt": z.string().nullable().optional(),
    "tags": z.array(CategoryTagDtoSchema).nullable().optional()
});
//# sourceMappingURL=CategoryDto.schema.js.map