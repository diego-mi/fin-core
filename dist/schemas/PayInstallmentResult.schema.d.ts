import { z } from "zod";
export declare const PayInstallmentResultSchema: z.ZodObject<{
    installmentId: z.ZodOptional<z.ZodString>;
    number: z.ZodOptional<z.ZodNumber>;
    paidAmount: z.ZodOptional<z.ZodNumber>;
    paidAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    number?: number | undefined;
    installmentId?: string | undefined;
    paidAmount?: number | undefined;
    paidAt?: string | undefined;
}, {
    number?: number | undefined;
    installmentId?: string | undefined;
    paidAmount?: number | undefined;
    paidAt?: string | undefined;
}>;
export type PayInstallmentResult = z.infer<typeof PayInstallmentResultSchema>;
//# sourceMappingURL=PayInstallmentResult.schema.d.ts.map