import { z } from "zod";
export declare const CreateBudgetResultSchema: z.ZodObject<{
    budgetId: z.ZodOptional<z.ZodString>;
    categoryId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    amount: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    method: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    categoryId?: string | undefined;
    amount?: number | undefined;
    currency?: {} | undefined;
    budgetId?: string | undefined;
    method?: {} | undefined;
    projectId?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | null | undefined;
}, {
    categoryId?: string | undefined;
    amount?: number | undefined;
    currency?: {} | undefined;
    budgetId?: string | undefined;
    method?: {} | undefined;
    projectId?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | null | undefined;
}>;
export type CreateBudgetResult = z.infer<typeof CreateBudgetResultSchema>;
//# sourceMappingURL=CreateBudgetResult.schema.d.ts.map