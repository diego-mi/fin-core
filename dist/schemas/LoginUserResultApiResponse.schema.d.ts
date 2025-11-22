import { z } from "zod";
export declare const LoginUserResultApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
        token: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        user: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            firstName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, "strip", z.ZodTypeAny, {
            id?: string | undefined;
            email?: string | null | undefined;
            firstName?: string | null | undefined;
            lastName?: string | null | undefined;
        }, {
            id?: string | undefined;
            email?: string | null | undefined;
            firstName?: string | null | undefined;
            lastName?: string | null | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        token?: string | null | undefined;
        user?: {
            id?: string | undefined;
            email?: string | null | undefined;
            firstName?: string | null | undefined;
            lastName?: string | null | undefined;
        } | undefined;
    }, {
        token?: string | null | undefined;
        user?: {
            id?: string | undefined;
            email?: string | null | undefined;
            firstName?: string | null | undefined;
            lastName?: string | null | undefined;
        } | undefined;
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        token?: string | null | undefined;
        user?: {
            id?: string | undefined;
            email?: string | null | undefined;
            firstName?: string | null | undefined;
            lastName?: string | null | undefined;
        } | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        token?: string | null | undefined;
        user?: {
            id?: string | undefined;
            email?: string | null | undefined;
            firstName?: string | null | undefined;
            lastName?: string | null | undefined;
        } | undefined;
    } | undefined;
    notifications?: any;
}>;
export type LoginUserResultApiResponse = z.infer<typeof LoginUserResultApiResponseSchema>;
//# sourceMappingURL=LoginUserResultApiResponse.schema.d.ts.map