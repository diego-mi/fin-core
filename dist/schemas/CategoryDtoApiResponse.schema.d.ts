import { z } from "zod";
export declare const CategoryDtoApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        icon: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        projectId: z.ZodOptional<z.ZodString>;
        isActive: z.ZodOptional<z.ZodBoolean>;
        createdAt: z.ZodOptional<z.ZodString>;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        tags: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            createdAt: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            name?: string | null | undefined;
            createdAt?: string | undefined;
            id?: string | undefined;
        }, {
            name?: string | null | undefined;
            createdAt?: string | undefined;
            id?: string | undefined;
        }>, "many">>>;
    }, "strip", z.ZodTypeAny, {
        name?: string | null | undefined;
        createdAt?: string | undefined;
        description?: string | null | undefined;
        id?: string | undefined;
        projectId?: string | undefined;
        isActive?: boolean | undefined;
        updatedAt?: string | null | undefined;
        color?: string | null | undefined;
        icon?: string | null | undefined;
        tags?: {
            name?: string | null | undefined;
            createdAt?: string | undefined;
            id?: string | undefined;
        }[] | null | undefined;
    }, {
        name?: string | null | undefined;
        createdAt?: string | undefined;
        description?: string | null | undefined;
        id?: string | undefined;
        projectId?: string | undefined;
        isActive?: boolean | undefined;
        updatedAt?: string | null | undefined;
        color?: string | null | undefined;
        icon?: string | null | undefined;
        tags?: {
            name?: string | null | undefined;
            createdAt?: string | undefined;
            id?: string | undefined;
        }[] | null | undefined;
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        name?: string | null | undefined;
        createdAt?: string | undefined;
        description?: string | null | undefined;
        id?: string | undefined;
        projectId?: string | undefined;
        isActive?: boolean | undefined;
        updatedAt?: string | null | undefined;
        color?: string | null | undefined;
        icon?: string | null | undefined;
        tags?: {
            name?: string | null | undefined;
            createdAt?: string | undefined;
            id?: string | undefined;
        }[] | null | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        name?: string | null | undefined;
        createdAt?: string | undefined;
        description?: string | null | undefined;
        id?: string | undefined;
        projectId?: string | undefined;
        isActive?: boolean | undefined;
        updatedAt?: string | null | undefined;
        color?: string | null | undefined;
        icon?: string | null | undefined;
        tags?: {
            name?: string | null | undefined;
            createdAt?: string | undefined;
            id?: string | undefined;
        }[] | null | undefined;
    } | undefined;
    notifications?: any;
}>;
export type CategoryDtoApiResponse = z.infer<typeof CategoryDtoApiResponseSchema>;
//# sourceMappingURL=CategoryDtoApiResponse.schema.d.ts.map