import { z } from "zod";
export declare const CreateCategoryResultSchema: z.ZodObject<{
    categoryId: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    icon: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    projectId: z.ZodOptional<z.ZodString>;
    createdAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    categoryId?: string | undefined;
    createdAt?: string | undefined;
    description?: string | null | undefined;
    projectId?: string | undefined;
    color?: string | null | undefined;
    icon?: string | null | undefined;
}, {
    name?: string | null | undefined;
    categoryId?: string | undefined;
    createdAt?: string | undefined;
    description?: string | null | undefined;
    projectId?: string | undefined;
    color?: string | null | undefined;
    icon?: string | null | undefined;
}>;
export type CreateCategoryResult = z.infer<typeof CreateCategoryResultSchema>;
//# sourceMappingURL=CreateCategoryResult.schema.d.ts.map