import { z } from "zod";
export declare const ProblemDetailsSchema: z.ZodObject<{
    type: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    detail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    instance: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    type?: string | null | undefined;
    status?: number | null | undefined;
    title?: string | null | undefined;
    detail?: string | null | undefined;
    instance?: string | null | undefined;
}, {
    type?: string | null | undefined;
    status?: number | null | undefined;
    title?: string | null | undefined;
    detail?: string | null | undefined;
    instance?: string | null | undefined;
}>;
export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>;
//# sourceMappingURL=ProblemDetails.schema.d.ts.map