import { z } from "zod";
export declare const GetProjectsResultApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
        projects: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            isActive: z.ZodOptional<z.ZodBoolean>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, "strip", z.ZodTypeAny, {
            name?: string | null | undefined;
            createdAt?: string | undefined;
            description?: string | null | undefined;
            currency?: string | null | undefined;
            id?: string | undefined;
            isActive?: boolean | undefined;
            updatedAt?: string | null | undefined;
        }, {
            name?: string | null | undefined;
            createdAt?: string | undefined;
            description?: string | null | undefined;
            currency?: string | null | undefined;
            id?: string | undefined;
            isActive?: boolean | undefined;
            updatedAt?: string | null | undefined;
        }>, "many">>>;
        totalCount: z.ZodOptional<z.ZodNumber>;
        page: z.ZodOptional<z.ZodNumber>;
        pageSize: z.ZodOptional<z.ZodNumber>;
        totalPages: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        totalCount?: number | undefined;
        page?: number | undefined;
        pageSize?: number | undefined;
        totalPages?: number | undefined;
        projects?: {
            name?: string | null | undefined;
            createdAt?: string | undefined;
            description?: string | null | undefined;
            currency?: string | null | undefined;
            id?: string | undefined;
            isActive?: boolean | undefined;
            updatedAt?: string | null | undefined;
        }[] | null | undefined;
    }, {
        totalCount?: number | undefined;
        page?: number | undefined;
        pageSize?: number | undefined;
        totalPages?: number | undefined;
        projects?: {
            name?: string | null | undefined;
            createdAt?: string | undefined;
            description?: string | null | undefined;
            currency?: string | null | undefined;
            id?: string | undefined;
            isActive?: boolean | undefined;
            updatedAt?: string | null | undefined;
        }[] | null | undefined;
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        totalCount?: number | undefined;
        page?: number | undefined;
        pageSize?: number | undefined;
        totalPages?: number | undefined;
        projects?: {
            name?: string | null | undefined;
            createdAt?: string | undefined;
            description?: string | null | undefined;
            currency?: string | null | undefined;
            id?: string | undefined;
            isActive?: boolean | undefined;
            updatedAt?: string | null | undefined;
        }[] | null | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        totalCount?: number | undefined;
        page?: number | undefined;
        pageSize?: number | undefined;
        totalPages?: number | undefined;
        projects?: {
            name?: string | null | undefined;
            createdAt?: string | undefined;
            description?: string | null | undefined;
            currency?: string | null | undefined;
            id?: string | undefined;
            isActive?: boolean | undefined;
            updatedAt?: string | null | undefined;
        }[] | null | undefined;
    } | undefined;
    notifications?: any;
}>;
export type GetProjectsResultApiResponse = z.infer<typeof GetProjectsResultApiResponseSchema>;
//# sourceMappingURL=GetProjectsResultApiResponse.schema.d.ts.map