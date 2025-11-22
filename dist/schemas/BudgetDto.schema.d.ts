import { z } from "zod";
export declare const BudgetDtoSchema: z.ZodObject<{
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
}>;
export type BudgetDto = z.infer<typeof BudgetDtoSchema>;
//# sourceMappingURL=BudgetDto.schema.d.ts.map