import { z } from "zod";
export declare const CreateInstallmentPlanResultSchema: z.ZodObject<{
    installmentPlanId: z.ZodOptional<z.ZodString>;
    transactionId: z.ZodOptional<z.ZodString>;
    totalAmount: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    installmentCount: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    transactionId?: string | undefined;
    currency?: {} | undefined;
    installmentPlanId?: string | undefined;
    totalAmount?: number | undefined;
    installmentCount?: number | undefined;
}, {
    transactionId?: string | undefined;
    currency?: {} | undefined;
    installmentPlanId?: string | undefined;
    totalAmount?: number | undefined;
    installmentCount?: number | undefined;
}>;
export type CreateInstallmentPlanResult = z.infer<typeof CreateInstallmentPlanResultSchema>;
//# sourceMappingURL=CreateInstallmentPlanResult.schema.d.ts.map