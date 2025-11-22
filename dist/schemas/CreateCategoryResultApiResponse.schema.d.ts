import { z } from "zod";
export declare const CreateCategoryResultApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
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
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        name?: string | null | undefined;
        categoryId?: string | undefined;
        createdAt?: string | undefined;
        description?: string | null | undefined;
        projectId?: string | undefined;
        color?: string | null | undefined;
        icon?: string | null | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        name?: string | null | undefined;
        categoryId?: string | undefined;
        createdAt?: string | undefined;
        description?: string | null | undefined;
        projectId?: string | undefined;
        color?: string | null | undefined;
        icon?: string | null | undefined;
    } | undefined;
    notifications?: any;
}>;
export type CreateCategoryResultApiResponse = z.infer<typeof CreateCategoryResultApiResponseSchema>;
//# sourceMappingURL=CreateCategoryResultApiResponse.schema.d.ts.map