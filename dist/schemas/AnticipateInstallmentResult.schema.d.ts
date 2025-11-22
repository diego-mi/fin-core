import { z } from "zod";
export declare const AnticipateInstallmentResultSchema: z.ZodObject<{
    installmentPlanId: z.ZodOptional<z.ZodString>;
    anticipatedCount: z.ZodOptional<z.ZodNumber>;
    totalInterestSaved: z.ZodOptional<z.ZodNumber>;
    anticipatedInstallments: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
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
    }>, "many">>>;
}, "strip", z.ZodTypeAny, {
    installmentPlanId?: string | undefined;
    anticipatedCount?: number | undefined;
    totalInterestSaved?: number | undefined;
    anticipatedInstallments?: {
        number?: number | undefined;
        installmentId?: string | undefined;
        originalTotalAmount?: number | undefined;
        paidAmount?: number | undefined;
        interestSaved?: number | undefined;
        paidAt?: string | undefined;
    }[] | null | undefined;
}, {
    installmentPlanId?: string | undefined;
    anticipatedCount?: number | undefined;
    totalInterestSaved?: number | undefined;
    anticipatedInstallments?: {
        number?: number | undefined;
        installmentId?: string | undefined;
        originalTotalAmount?: number | undefined;
        paidAmount?: number | undefined;
        interestSaved?: number | undefined;
        paidAt?: string | undefined;
    }[] | null | undefined;
}>;
export type AnticipateInstallmentResult = z.infer<typeof AnticipateInstallmentResultSchema>;
//# sourceMappingURL=AnticipateInstallmentResult.schema.d.ts.map