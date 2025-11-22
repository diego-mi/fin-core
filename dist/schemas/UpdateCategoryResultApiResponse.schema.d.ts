import { z } from "zod";
export declare const UpdateCategoryResultApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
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
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        name?: string | null | undefined;
        categoryId?: string | undefined;
        description?: string | null | undefined;
        updatedAt?: string | null | undefined;
        color?: string | null | undefined;
        icon?: string | null | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        name?: string | null | undefined;
        categoryId?: string | undefined;
        description?: string | null | undefined;
        updatedAt?: string | null | undefined;
        color?: string | null | undefined;
        icon?: string | null | undefined;
    } | undefined;
    notifications?: any;
}>;
export type UpdateCategoryResultApiResponse = z.infer<typeof UpdateCategoryResultApiResponseSchema>;
//# sourceMappingURL=UpdateCategoryResultApiResponse.schema.d.ts.map