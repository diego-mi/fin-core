import { z } from "zod";
export declare const UpdateProjectResultApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
        projectId: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
        updatedAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name?: string | null | undefined;
        description?: string | null | undefined;
        currency?: {} | undefined;
        projectId?: string | undefined;
        updatedAt?: string | undefined;
    }, {
        name?: string | null | undefined;
        description?: string | null | undefined;
        currency?: {} | undefined;
        projectId?: string | undefined;
        updatedAt?: string | undefined;
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        name?: string | null | undefined;
        description?: string | null | undefined;
        currency?: {} | undefined;
        projectId?: string | undefined;
        updatedAt?: string | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        name?: string | null | undefined;
        description?: string | null | undefined;
        currency?: {} | undefined;
        projectId?: string | undefined;
        updatedAt?: string | undefined;
    } | undefined;
    notifications?: any;
}>;
export type UpdateProjectResultApiResponse = z.infer<typeof UpdateProjectResultApiResponseSchema>;
//# sourceMappingURL=UpdateProjectResultApiResponse.schema.d.ts.map