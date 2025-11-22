import { z } from "zod";
export declare const AddCategoryTagResultSchema: z.ZodObject<{
    tagId: z.ZodOptional<z.ZodString>;
    categoryId: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    createdAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    tagId?: string | undefined;
    categoryId?: string | undefined;
    createdAt?: string | undefined;
}, {
    name?: string | null | undefined;
    tagId?: string | undefined;
    categoryId?: string | undefined;
    createdAt?: string | undefined;
}>;
export type AddCategoryTagResult = z.infer<typeof AddCategoryTagResultSchema>;
//# sourceMappingURL=AddCategoryTagResult.schema.d.ts.map