import { z } from "zod";
export declare const CreateProjectResultApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
        projectId: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
        createdAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name?: string | null | undefined;
        createdAt?: string | undefined;
        description?: string | null | undefined;
        currency?: {} | undefined;
        projectId?: string | undefined;
    }, {
        name?: string | null | undefined;
        createdAt?: string | undefined;
        description?: string | null | undefined;
        currency?: {} | undefined;
        projectId?: string | undefined;
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        name?: string | null | undefined;
        createdAt?: string | undefined;
        description?: string | null | undefined;
        currency?: {} | undefined;
        projectId?: string | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        name?: string | null | undefined;
        createdAt?: string | undefined;
        description?: string | null | undefined;
        currency?: {} | undefined;
        projectId?: string | undefined;
    } | undefined;
    notifications?: any;
}>;
export type CreateProjectResultApiResponse = z.infer<typeof CreateProjectResultApiResponseSchema>;
//# sourceMappingURL=CreateProjectResultApiResponse.schema.d.ts.map