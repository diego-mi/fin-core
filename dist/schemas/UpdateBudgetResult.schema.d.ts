import { z } from "zod";
export declare const UpdateBudgetResultSchema: z.ZodObject<{
    budgetId: z.ZodOptional<z.ZodString>;
    amount: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    amount?: number | undefined;
    currency?: {} | undefined;
    budgetId?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | null | undefined;
}, {
    amount?: number | undefined;
    currency?: {} | undefined;
    budgetId?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | null | undefined;
}>;
export type UpdateBudgetResult = z.infer<typeof UpdateBudgetResultSchema>;
//# sourceMappingURL=UpdateBudgetResult.schema.d.ts.map