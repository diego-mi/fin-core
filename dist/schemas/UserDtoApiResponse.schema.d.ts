import { z } from "zod";
export declare const UserDtoApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        firstName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        lastName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        isActive: z.ZodOptional<z.ZodBoolean>;
        createdAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        createdAt?: string | undefined;
        id?: string | undefined;
        isActive?: boolean | undefined;
        email?: string | null | undefined;
        firstName?: string | null | undefined;
        lastName?: string | null | undefined;
    }, {
        createdAt?: string | undefined;
        id?: string | undefined;
        isActive?: boolean | undefined;
        email?: string | null | undefined;
        firstName?: string | null | undefined;
        lastName?: string | null | undefined;
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        createdAt?: string | undefined;
        id?: string | undefined;
        isActive?: boolean | undefined;
        email?: string | null | undefined;
        firstName?: string | null | undefined;
        lastName?: string | null | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        createdAt?: string | undefined;
        id?: string | undefined;
        isActive?: boolean | undefined;
        email?: string | null | undefined;
        firstName?: string | null | undefined;
        lastName?: string | null | undefined;
    } | undefined;
    notifications?: any;
}>;
export type UserDtoApiResponse = z.infer<typeof UserDtoApiResponseSchema>;
//# sourceMappingURL=UserDtoApiResponse.schema.d.ts.map