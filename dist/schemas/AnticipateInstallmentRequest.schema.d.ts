import { z } from "zod";
export declare const AnticipateInstallmentRequestSchema: z.ZodObject<{
    anticipatedInstallmentNumbers: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodNumber, "many">>>;
    recalculateInterest: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    anticipatedInstallmentNumbers?: number[] | null | undefined;
    recalculateInterest?: boolean | undefined;
}, {
    anticipatedInstallmentNumbers?: number[] | null | undefined;
    recalculateInterest?: boolean | undefined;
}>;
export type AnticipateInstallmentRequest = z.infer<typeof AnticipateInstallmentRequestSchema>;
//# sourceMappingURL=AnticipateInstallmentRequest.schema.d.ts.map