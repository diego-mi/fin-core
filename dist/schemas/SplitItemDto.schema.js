import { z } from "zod";
export const SplitItemDtoSchema = z.object({
    "amount": z.number().optional(),
    "categoryId": z.string().nullable().optional(),
    "description": z.string().nullable().optional(),
    "order": z.number().optional()
});
//# sourceMappingURL=SplitItemDto.schema.js.map