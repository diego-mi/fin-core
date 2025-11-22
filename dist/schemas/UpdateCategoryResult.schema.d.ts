import { z } from "zod";
export declare const UpdateCategoryResultSchema: z.ZodObject<{
    categoryId: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    icon: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    categoryId?: string | undefined;
    description?: string | null | undefined;
    updatedAt?: string | null | undefined;
    color?: string | null | undefined;
    icon?: string | null | undefined;
}, {
    name?: string | null | undefined;
    categoryId?: string | undefined;
    description?: string | null | undefined;
    updatedAt?: string | null | undefined;
    color?: string | null | undefined;
    icon?: string | null | undefined;
}>;
export type UpdateCategoryResult = z.infer<typeof UpdateCategoryResultSchema>;
//# sourceMappingURL=UpdateCategoryResult.schema.d.ts.map