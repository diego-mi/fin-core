import { z } from "zod";
export declare const AdjustBudgetResultSchema: z.ZodObject<{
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
}>;
export type AdjustBudgetResult = z.infer<typeof AdjustBudgetResultSchema>;
//# sourceMappingURL=AdjustBudgetResult.schema.d.ts.map