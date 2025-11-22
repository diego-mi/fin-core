import { z } from "zod";
export declare const PayInstallmentRequestSchema: z.ZodObject<{
    paidAmount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    paidDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    paidAmount?: number | null | undefined;
    paidDate?: string | null | undefined;
}, {
    paidAmount?: number | null | undefined;
    paidDate?: string | null | undefined;
}>;
export type PayInstallmentRequest = z.infer<typeof PayInstallmentRequestSchema>;
//# sourceMappingURL=PayInstallmentRequest.schema.d.ts.map