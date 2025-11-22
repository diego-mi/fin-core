import { z } from "zod";
export declare const GetBudgetsResultApiResponseSchema: z.ZodObject<{
    success: z.ZodOptional<z.ZodBoolean>;
    data: z.ZodOptional<z.ZodObject<{
        budgets: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
            budgetId: z.ZodOptional<z.ZodString>;
            categoryId: z.ZodOptional<z.ZodString>;
            projectId: z.ZodOptional<z.ZodString>;
            amount: z.ZodOptional<z.ZodNumber>;
            currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
            method: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
            startDate: z.ZodOptional<z.ZodString>;
            endDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            averageMonths: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            incomePercentage: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            isActive: z.ZodOptional<z.ZodBoolean>;
            createdAt: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            actualSpent: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            categoryId?: string | undefined;
            createdAt?: string | undefined;
            amount?: number | undefined;
            currency?: {} | undefined;
            budgetId?: string | undefined;
            method?: {} | undefined;
            averageMonths?: number | null | undefined;
            incomePercentage?: number | null | undefined;
            projectId?: string | undefined;
            isActive?: boolean | undefined;
            updatedAt?: string | null | undefined;
            startDate?: string | undefined;
            endDate?: string | null | undefined;
            actualSpent?: number | undefined;
        }, {
            categoryId?: string | undefined;
            createdAt?: string | undefined;
            amount?: number | undefined;
            currency?: {} | undefined;
            budgetId?: string | undefined;
            method?: {} | undefined;
            averageMonths?: number | null | undefined;
            incomePercentage?: number | null | undefined;
            projectId?: string | undefined;
            isActive?: boolean | undefined;
            updatedAt?: string | null | undefined;
            startDate?: string | undefined;
            endDate?: string | null | undefined;
            actualSpent?: number | undefined;
        }>, "many">>>;
        totalCount: z.ZodOptional<z.ZodNumber>;
        page: z.ZodOptional<z.ZodNumber>;
        pageSize: z.ZodOptional<z.ZodNumber>;
        totalPages: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        budgets?: {
            categoryId?: string | undefined;
            createdAt?: string | undefined;
            amount?: number | undefined;
            currency?: {} | undefined;
            budgetId?: string | undefined;
            method?: {} | undefined;
            averageMonths?: number | null | undefined;
            incomePercentage?: number | null | undefined;
            projectId?: string | undefined;
            isActive?: boolean | undefined;
            updatedAt?: string | null | undefined;
            startDate?: string | undefined;
            endDate?: string | null | undefined;
            actualSpent?: number | undefined;
        }[] | null | undefined;
        totalCount?: number | undefined;
        page?: number | undefined;
        pageSize?: number | undefined;
        totalPages?: number | undefined;
    }, {
        budgets?: {
            categoryId?: string | undefined;
            createdAt?: string | undefined;
            amount?: number | undefined;
            currency?: {} | undefined;
            budgetId?: string | undefined;
            method?: {} | undefined;
            averageMonths?: number | null | undefined;
            incomePercentage?: number | null | undefined;
            projectId?: string | undefined;
            isActive?: boolean | undefined;
            updatedAt?: string | null | undefined;
            startDate?: string | undefined;
            endDate?: string | null | undefined;
            actualSpent?: number | undefined;
        }[] | null | undefined;
        totalCount?: number | undefined;
        page?: number | undefined;
        pageSize?: number | undefined;
        totalPages?: number | undefined;
    }>>;
    notifications: z.ZodOptional<z.ZodNullable<z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    success?: boolean | undefined;
    data?: {
        budgets?: {
            categoryId?: string | undefined;
            createdAt?: string | undefined;
            amount?: number | undefined;
            currency?: {} | undefined;
            budgetId?: string | undefined;
            method?: {} | undefined;
            averageMonths?: number | null | undefined;
            incomePercentage?: number | null | undefined;
            projectId?: string | undefined;
            isActive?: boolean | undefined;
            updatedAt?: string | null | undefined;
            startDate?: string | undefined;
            endDate?: string | null | undefined;
            actualSpent?: number | undefined;
        }[] | null | undefined;
        totalCount?: number | undefined;
        page?: number | undefined;
        pageSize?: number | undefined;
        totalPages?: number | undefined;
    } | undefined;
    notifications?: any;
}, {
    success?: boolean | undefined;
    data?: {
        budgets?: {
            categoryId?: string | undefined;
            createdAt?: string | undefined;
            amount?: number | undefined;
            currency?: {} | undefined;
            budgetId?: string | undefined;
            method?: {} | undefined;
            averageMonths?: number | null | undefined;
            incomePercentage?: number | null | undefined;
            projectId?: string | undefined;
            isActive?: boolean | undefined;
            updatedAt?: string | null | undefined;
            startDate?: string | undefined;
            endDate?: string | null | undefined;
            actualSpent?: number | undefined;
        }[] | null | undefined;
        totalCount?: number | undefined;
        page?: number | undefined;
        pageSize?: number | undefined;
        totalPages?: number | undefined;
    } | undefined;
    notifications?: any;
}>;
export type GetBudgetsResultApiResponse = z.infer<typeof GetBudgetsResultApiResponseSchema>;
//# sourceMappingURL=GetBudgetsResultApiResponse.schema.d.ts.map