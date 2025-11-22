import { z } from "zod";
export declare const UpdateBudgetsBatchDtoSchema: z.ZodObject<{
    year: z.ZodOptional<z.ZodNumber>;
    month: z.ZodOptional<z.ZodNumber>;
    budgets: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        budgetId: z.ZodOptional<z.ZodString>;
        amount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        amount?: number | null | undefined;
        currency?: string | null | undefined;
        budgetId?: string | undefined;
    }, {
        amount?: number | null | undefined;
        currency?: string | null | undefined;
        budgetId?: string | undefined;
    }>, "many">>>;
}, "strip", z.ZodTypeAny, {
    budgets?: {
        amount?: number | null | undefined;
        currency?: string | null | undefined;
        budgetId?: string | undefined;
    }[] | null | undefined;
    year?: number | undefined;
    month?: number | undefined;
}, {
    budgets?: {
        amount?: number | null | undefined;
        currency?: string | null | undefined;
        budgetId?: string | undefined;
    }[] | null | undefined;
    year?: number | undefined;
    month?: number | undefined;
}>;
export type UpdateBudgetsBatchDto = z.infer<typeof UpdateBudgetsBatchDtoSchema>;
//# sourceMappingURL=UpdateBudgetsBatchDto.schema.d.ts.map