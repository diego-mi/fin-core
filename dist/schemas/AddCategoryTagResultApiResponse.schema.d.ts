import { z } from "zod";
export declare const AddCategoryTagResultApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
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
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        name?: string | null | undefined;
        tagId?: string | undefined;
        categoryId?: string | undefined;
        createdAt?: string | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        name?: string | null | undefined;
        tagId?: string | undefined;
        categoryId?: string | undefined;
        createdAt?: string | undefined;
    } | undefined;
    notifications?: any;
}>;
export type AddCategoryTagResultApiResponse = z.infer<typeof AddCategoryTagResultApiResponseSchema>;
//# sourceMappingURL=AddCategoryTagResultApiResponse.schema.d.ts.map