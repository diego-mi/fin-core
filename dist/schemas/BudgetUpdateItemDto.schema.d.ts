import { z } from "zod";
export declare const BudgetUpdateItemDtoSchema: z.ZodObject<{
    budgetId: z.ZodOptional<z.ZodString>;
    amount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    amount?: number | null | undefined;
    currency?: string | null | undefined;
    budgetId?: string | undefined;
}, {
    amount?: number | null | undefined;
    currency?: string | null | undefined;
    budgetId?: string | undefined;
}>;
export type BudgetUpdateItemDto = z.infer<typeof BudgetUpdateItemDtoSchema>;
//# sourceMappingURL=BudgetUpdateItemDto.schema.d.ts.map