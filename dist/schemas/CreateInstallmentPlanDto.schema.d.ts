import { z } from "zod";
export declare const CreateInstallmentPlanDtoSchema: z.ZodObject<{
    transactionId: z.ZodOptional<z.ZodString>;
    totalAmount: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    interestRate: z.ZodOptional<z.ZodNumber>;
    interestRateType: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    installmentCount: z.ZodOptional<z.ZodNumber>;
    calculationMethod: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    startDate: z.ZodOptional<z.ZodString>;
    gracePeriod: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    installments: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        number: z.ZodOptional<z.ZodNumber>;
        dueDate: z.ZodOptional<z.ZodString>;
        principalAmount: z.ZodOptional<z.ZodNumber>;
        interestAmount: z.ZodOptional<z.ZodNumber>;
        totalAmount: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        number?: number | undefined;
        dueDate?: string | undefined;
        principalAmount?: number | undefined;
        interestAmount?: number | undefined;
        totalAmount?: number | undefined;
    }, {
        number?: number | undefined;
        dueDate?: string | undefined;
        principalAmount?: number | undefined;
        interestAmount?: number | undefined;
        totalAmount?: number | undefined;
    }>, "many">>>;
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
    installments?: {
        number?: number | undefined;
        dueDate?: string | undefined;
        principalAmount?: number | undefined;
        interestAmount?: number | undefined;
        totalAmount?: number | undefined;
    }[] | null | undefined;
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
    installments?: {
        number?: number | undefined;
        dueDate?: string | undefined;
        principalAmount?: number | undefined;
        interestAmount?: number | undefined;
        totalAmount?: number | undefined;
    }[] | null | undefined;
}>;
export type CreateInstallmentPlanDto = z.infer<typeof CreateInstallmentPlanDtoSchema>;
//# sourceMappingURL=CreateInstallmentPlanDto.schema.d.ts.map