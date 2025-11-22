import { z } from "zod";
export declare const AdjustBudgetResultApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
        budgetId: z.ZodOptional<z.ZodString>;
        previousAmount: z.ZodOptional<z.ZodNumber>;
        newAmount: z.ZodOptional<z.ZodNumber>;
        adjustmentAmount: z.ZodOptional<z.ZodNumber>;
        reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        adjustmentAmount?: number | undefined;
        reason?: string | null | undefined;
        budgetId?: string | undefined;
        previousAmount?: number | undefined;
        newAmount?: number | undefined;
    }, {
        adjustmentAmount?: number | undefined;
        reason?: string | null | undefined;
        budgetId?: string | undefined;
        previousAmount?: number | undefined;
        newAmount?: number | undefined;
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        adjustmentAmount?: number | undefined;
        reason?: string | null | undefined;
        budgetId?: string | undefined;
        previousAmount?: number | undefined;
        newAmount?: number | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        adjustmentAmount?: number | undefined;
        reason?: string | null | undefined;
        budgetId?: string | undefined;
        previousAmount?: number | undefined;
        newAmount?: number | undefined;
    } | undefined;
    notifications?: any;
}>;
export type AdjustBudgetResultApiResponse = z.infer<typeof AdjustBudgetResultApiResponseSchema>;
//# sourceMappingURL=AdjustBudgetResultApiResponse.schema.d.ts.map