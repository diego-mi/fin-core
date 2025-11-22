import { z } from "zod";
export declare const ObjectApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: any;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: any;
    notifications?: any;
}>;
export type ObjectApiResponse = z.infer<typeof ObjectApiResponseSchema>;
//# sourceMappingURL=ObjectApiResponse.schema.d.ts.map