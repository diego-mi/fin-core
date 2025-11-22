import { z } from "zod";
export declare const SimulateInstallmentPlanResultSchema: z.ZodObject<{
    totalAmount: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    totalInterest: z.ZodOptional<z.ZodNumber>;
    totalPrincipal: z.ZodOptional<z.ZodNumber>;
    installments: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        number: z.ZodOptional<z.ZodNumber>;
        dueDate: z.ZodOptional<z.ZodString>;
        principalAmount: z.ZodOptional<z.ZodNumber>;
        interestAmount: z.ZodOptional<z.ZodNumber>;
        totalAmount: z.ZodOptional<z.ZodNumber>;
        remainingBalance: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        number?: number | undefined;
        dueDate?: string | undefined;
        principalAmount?: number | undefined;
        interestAmount?: number | undefined;
        totalAmount?: number | undefined;
        remainingBalance?: number | undefined;
    }, {
        number?: number | undefined;
        dueDate?: string | undefined;
        principalAmount?: number | undefined;
        interestAmount?: number | undefined;
        totalAmount?: number | undefined;
        remainingBalance?: number | undefined;
    }>, "many">>>;
}, "strip", z.ZodTypeAny, {
    currency?: {} | undefined;
    totalAmount?: number | undefined;
    installments?: {
        number?: number | undefined;
        dueDate?: string | undefined;
        principalAmount?: number | undefined;
        interestAmount?: number | undefined;
        totalAmount?: number | undefined;
        remainingBalance?: number | undefined;
    }[] | null | undefined;
    totalInterest?: number | undefined;
    totalPrincipal?: number | undefined;
}, {
    currency?: {} | undefined;
    totalAmount?: number | undefined;
    installments?: {
        number?: number | undefined;
        dueDate?: string | undefined;
        principalAmount?: number | undefined;
        interestAmount?: number | undefined;
        totalAmount?: number | undefined;
        remainingBalance?: number | undefined;
    }[] | null | undefined;
    totalInterest?: number | undefined;
    totalPrincipal?: number | undefined;
}>;
export type SimulateInstallmentPlanResult = z.infer<typeof SimulateInstallmentPlanResultSchema>;
//# sourceMappingURL=SimulateInstallmentPlanResult.schema.d.ts.map