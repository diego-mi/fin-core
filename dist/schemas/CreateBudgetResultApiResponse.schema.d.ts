import { z } from "zod";
export declare const CreateBudgetResultApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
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
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        categoryId?: string | undefined;
        amount?: number | undefined;
        currency?: {} | undefined;
        budgetId?: string | undefined;
        method?: {} | undefined;
        projectId?: string | undefined;
        startDate?: string | undefined;
        endDate?: string | null | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        categoryId?: string | undefined;
        amount?: number | undefined;
        currency?: {} | undefined;
        budgetId?: string | undefined;
        method?: {} | undefined;
        projectId?: string | undefined;
        startDate?: string | undefined;
        endDate?: string | null | undefined;
    } | undefined;
    notifications?: any;
}>;
export type CreateBudgetResultApiResponse = z.infer<typeof CreateBudgetResultApiResponseSchema>;
//# sourceMappingURL=CreateBudgetResultApiResponse.schema.d.ts.map