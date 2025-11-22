import { z } from "zod";
export declare const SimulateInstallmentPlanDtoSchema: z.ZodObject<{
    transactionId: z.ZodOptional<z.ZodString>;
    totalAmount: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    interestRate: z.ZodOptional<z.ZodNumber>;
    interestRateType: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    installmentCount: z.ZodOptional<z.ZodNumber>;
    calculationMethod: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    startDate: z.ZodOptional<z.ZodString>;
    gracePeriod: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    transactionId?: string | undefined;
    currency?: {} | undefined;
    startDate?: string | undefined;
    totalAmount?: number | undefined;
    interestRate?: number | undefined;
    interestRateType?: {} | undefined;
    installmentCount?: number | undefined;
    calculationMethod?: {} | undefined;
    gracePeriod?: number | null | undefined;
}, {
    transactionId?: string | undefined;
    currency?: {} | undefined;
    startDate?: string | undefined;
    totalAmount?: number | undefined;
    interestRate?: number | undefined;
    interestRateType?: {} | undefined;
    installmentCount?: number | undefined;
    calculationMethod?: {} | undefined;
    gracePeriod?: number | null | undefined;
}>;
export type SimulateInstallmentPlanDto = z.infer<typeof SimulateInstallmentPlanDtoSchema>;
//# sourceMappingURL=SimulateInstallmentPlanDto.schema.d.ts.map