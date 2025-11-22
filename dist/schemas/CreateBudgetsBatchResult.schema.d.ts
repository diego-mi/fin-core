import { z } from "zod";
export declare const CreateBudgetsBatchResultSchema: z.ZodObject<{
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
}>;
export type CreateBudgetsBatchResult = z.infer<typeof CreateBudgetsBatchResultSchema>;
//# sourceMappingURL=CreateBudgetsBatchResult.schema.d.ts.map