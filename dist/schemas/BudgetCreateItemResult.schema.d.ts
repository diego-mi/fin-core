import { z } from "zod";
export declare const BudgetCreateItemResultSchema: z.ZodObject<{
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
}>;
export type BudgetCreateItemResult = z.infer<typeof BudgetCreateItemResultSchema>;
//# sourceMappingURL=BudgetCreateItemResult.schema.d.ts.map