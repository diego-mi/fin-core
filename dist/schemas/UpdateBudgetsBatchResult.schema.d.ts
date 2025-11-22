import { z } from "zod";
export declare const UpdateBudgetsBatchResultSchema: z.ZodObject<{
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
}>;
export type UpdateBudgetsBatchResult = z.infer<typeof UpdateBudgetsBatchResultSchema>;
//# sourceMappingURL=UpdateBudgetsBatchResult.schema.d.ts.map