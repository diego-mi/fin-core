import { z } from "zod";
export declare const CreateBudgetsBatchResultApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
        createdCount: z.ZodOptional<z.ZodNumber>;
        createdBudgets: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            budgetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            categoryId: z.ZodOptional<z.ZodString>;
            success: z.ZodOptional<z.ZodBoolean>;
            error: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, "strip", z.ZodTypeAny, {
            categoryId?: string | undefined;
            success?: boolean | undefined;
            budgetId?: string | null | undefined;
            error?: string | null | undefined;
        }, {
            categoryId?: string | undefined;
            success?: boolean | undefined;
            budgetId?: string | null | undefined;
            error?: string | null | undefined;
        }>, "many">>>;
    }, "strip", z.ZodTypeAny, {
        createdCount?: number | undefined;
        createdBudgets?: {
            categoryId?: string | undefined;
            success?: boolean | undefined;
            budgetId?: string | null | undefined;
            error?: string | null | undefined;
        }[] | null | undefined;
    }, {
        createdCount?: number | undefined;
        createdBudgets?: {
            categoryId?: string | undefined;
            success?: boolean | undefined;
            budgetId?: string | null | undefined;
            error?: string | null | undefined;
        }[] | null | undefined;
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        createdCount?: number | undefined;
        createdBudgets?: {
            categoryId?: string | undefined;
            success?: boolean | undefined;
            budgetId?: string | null | undefined;
            error?: string | null | undefined;
        }[] | null | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        createdCount?: number | undefined;
        createdBudgets?: {
            categoryId?: string | undefined;
            success?: boolean | undefined;
            budgetId?: string | null | undefined;
            error?: string | null | undefined;
        }[] | null | undefined;
    } | undefined;
    notifications?: any;
}>;
export type CreateBudgetsBatchResultApiResponse = z.infer<typeof CreateBudgetsBatchResultApiResponseSchema>;
//# sourceMappingURL=CreateBudgetsBatchResultApiResponse.schema.d.ts.map