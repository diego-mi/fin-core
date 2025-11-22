import { z } from "zod";
export declare const ApplyBudgetMethodResultApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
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
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        currency?: {} | undefined;
        budgetId?: string | undefined;
        newAmount?: number | undefined;
        method?: {} | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        currency?: {} | undefined;
        budgetId?: string | undefined;
        newAmount?: number | undefined;
        method?: {} | undefined;
    } | undefined;
    notifications?: any;
}>;
export type ApplyBudgetMethodResultApiResponse = z.infer<typeof ApplyBudgetMethodResultApiResponseSchema>;
//# sourceMappingURL=ApplyBudgetMethodResultApiResponse.schema.d.ts.map