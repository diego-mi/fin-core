import { z } from "zod";
export declare const AnticipatedInstallmentItemSchema: z.ZodObject<{
    installmentId: z.ZodOptional<z.ZodString>;
    number: z.ZodOptional<z.ZodNumber>;
    originalTotalAmount: z.ZodOptional<z.ZodNumber>;
    paidAmount: z.ZodOptional<z.ZodNumber>;
    interestSaved: z.ZodOptional<z.ZodNumber>;
    paidAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    number?: number | undefined;
    installmentId?: string | undefined;
    originalTotalAmount?: number | undefined;
    paidAmount?: number | undefined;
    interestSaved?: number | undefined;
    paidAt?: string | undefined;
}, {
    number?: number | undefined;
    installmentId?: string | undefined;
    originalTotalAmount?: number | undefined;
    paidAmount?: number | undefined;
    interestSaved?: number | undefined;
    paidAt?: string | undefined;
}>;
export type AnticipatedInstallmentItem = z.infer<typeof AnticipatedInstallmentItemSchema>;
//# sourceMappingURL=AnticipatedInstallmentItem.schema.d.ts.map