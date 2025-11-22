import { z } from "zod";
export declare const BudgetUpdateItemResultSchema: z.ZodObject<{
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
}>;
export type BudgetUpdateItemResult = z.infer<typeof BudgetUpdateItemResultSchema>;
//# sourceMappingURL=BudgetUpdateItemResult.schema.d.ts.map