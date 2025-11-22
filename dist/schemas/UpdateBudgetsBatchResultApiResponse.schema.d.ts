import { z } from "zod";
export declare const UpdateBudgetsBatchResultApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
        updatedCount: z.ZodOptional<z.ZodNumber>;
        updatedBudgets: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            budgetId: z.ZodOptional<z.ZodString>;
            newAmount: z.ZodOptional<z.ZodNumber>;
            success: z.ZodOptional<z.ZodBoolean>;
            error: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, "strip", z.ZodTypeAny, {
            success?: boolean | undefined;
            budgetId?: string | undefined;
            newAmount?: number | undefined;
            error?: string | null | undefined;
        }, {
            success?: boolean | undefined;
            budgetId?: string | undefined;
            newAmount?: number | undefined;
            error?: string | null | undefined;
        }>, "many">>>;
    }, "strip", z.ZodTypeAny, {
        updatedCount?: number | undefined;
        updatedBudgets?: {
            success?: boolean | undefined;
            budgetId?: string | undefined;
            newAmount?: number | undefined;
            error?: string | null | undefined;
        }[] | null | undefined;
    }, {
        updatedCount?: number | undefined;
        updatedBudgets?: {
            success?: boolean | undefined;
            budgetId?: string | undefined;
            newAmount?: number | undefined;
            error?: string | null | undefined;
        }[] | null | undefined;
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        updatedCount?: number | undefined;
        updatedBudgets?: {
            success?: boolean | undefined;
            budgetId?: string | undefined;
            newAmount?: number | undefined;
            error?: string | null | undefined;
        }[] | null | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        updatedCount?: number | undefined;
        updatedBudgets?: {
            success?: boolean | undefined;
            budgetId?: string | undefined;
            newAmount?: number | undefined;
            error?: string | null | undefined;
        }[] | null | undefined;
    } | undefined;
    notifications?: any;
}>;
export type UpdateBudgetsBatchResultApiResponse = z.infer<typeof UpdateBudgetsBatchResultApiResponseSchema>;
//# sourceMappingURL=UpdateBudgetsBatchResultApiResponse.schema.d.ts.map