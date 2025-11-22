import { z } from "zod";
export declare const AddCategoryTagDtoSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
}, {
    name?: string | null | undefined;
}>;
export type AddCategoryTagDto = z.infer<typeof AddCategoryTagDtoSchema>;
//# sourceMappingURL=AddCategoryTagDto.schema.d.ts.map