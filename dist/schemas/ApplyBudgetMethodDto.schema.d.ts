import { z } from "zod";
export declare const ApplyBudgetMethodDtoSchema: z.ZodObject<{
    method: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    averageMonths: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    incomePercentage: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    referenceDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    method?: {} | undefined;
    averageMonths?: number | null | undefined;
    incomePercentage?: number | null | undefined;
    referenceDate?: string | null | undefined;
}, {
    method?: {} | undefined;
    averageMonths?: number | null | undefined;
    incomePercentage?: number | null | undefined;
    referenceDate?: string | null | undefined;
}>;
export type ApplyBudgetMethodDto = z.infer<typeof ApplyBudgetMethodDtoSchema>;
//# sourceMappingURL=ApplyBudgetMethodDto.schema.d.ts.map