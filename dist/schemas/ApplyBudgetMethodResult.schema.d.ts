import { z } from "zod";
export declare const ApplyBudgetMethodResultSchema: z.ZodObject<{
    budgetId: z.ZodOptional<z.ZodString>;
    newAmount: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    method: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
}, "strip", z.ZodTypeAny, {
    currency?: {} | undefined;
    budgetId?: string | undefined;
    newAmount?: number | undefined;
    method?: {} | undefined;
}, {
    currency?: {} | undefined;
    budgetId?: string | undefined;
    newAmount?: number | undefined;
    method?: {} | undefined;
}>;
export type ApplyBudgetMethodResult = z.infer<typeof ApplyBudgetMethodResultSchema>;
//# sourceMappingURL=ApplyBudgetMethodResult.schema.d.ts.map