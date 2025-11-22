import { z } from "zod";
export declare const CreateBudgetDtoSchema: z.ZodObject<{
    categoryId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    amount: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    method: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    averageMonths: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    incomePercentage: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    categoryId?: string | undefined;
    amount?: number | undefined;
    currency?: string | null | undefined;
    method?: {} | undefined;
    averageMonths?: number | null | undefined;
    incomePercentage?: number | null | undefined;
    projectId?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | null | undefined;
}, {
    categoryId?: string | undefined;
    amount?: number | undefined;
    currency?: string | null | undefined;
    method?: {} | undefined;
    averageMonths?: number | null | undefined;
    incomePercentage?: number | null | undefined;
    projectId?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | null | undefined;
}>;
export type CreateBudgetDto = z.infer<typeof CreateBudgetDtoSchema>;
//# sourceMappingURL=CreateBudgetDto.schema.d.ts.map