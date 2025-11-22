import { z } from "zod";
export declare const UpdateBudgetResultApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
        budgetId: z.ZodOptional<z.ZodString>;
        amount: z.ZodOptional<z.ZodNumber>;
        currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
        startDate: z.ZodOptional<z.ZodString>;
        endDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        amount?: number | undefined;
        currency?: {} | undefined;
        budgetId?: string | undefined;
        startDate?: string | undefined;
        endDate?: string | null | undefined;
    }, {
        amount?: number | undefined;
        currency?: {} | undefined;
        budgetId?: string | undefined;
        startDate?: string | undefined;
        endDate?: string | null | undefined;
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        amount?: number | undefined;
        currency?: {} | undefined;
        budgetId?: string | undefined;
        startDate?: string | undefined;
        endDate?: string | null | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        amount?: number | undefined;
        currency?: {} | undefined;
        budgetId?: string | undefined;
        startDate?: string | undefined;
        endDate?: string | null | undefined;
    } | undefined;
    notifications?: any;
}>;
export type UpdateBudgetResultApiResponse = z.infer<typeof UpdateBudgetResultApiResponseSchema>;
//# sourceMappingURL=UpdateBudgetResultApiResponse.schema.d.ts.map