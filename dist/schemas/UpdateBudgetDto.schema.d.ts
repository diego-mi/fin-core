import { z } from "zod";
export declare const UpdateBudgetDtoSchema: z.ZodObject<{
    amount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    endDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    amount?: number | null | undefined;
    currency?: string | null | undefined;
    startDate?: string | null | undefined;
    endDate?: string | null | undefined;
}, {
    amount?: number | null | undefined;
    currency?: string | null | undefined;
    startDate?: string | null | undefined;
    endDate?: string | null | undefined;
}>;
export type UpdateBudgetDto = z.infer<typeof UpdateBudgetDtoSchema>;
//# sourceMappingURL=UpdateBudgetDto.schema.d.ts.map