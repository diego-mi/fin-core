import { z } from "zod";
export declare const AdjustBudgetDtoSchema: z.ZodObject<{
    adjustmentAmount: z.ZodOptional<z.ZodNumber>;
    reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    adjustmentAmount?: number | undefined;
    reason?: string | null | undefined;
}, {
    adjustmentAmount?: number | undefined;
    reason?: string | null | undefined;
}>;
export type AdjustBudgetDto = z.infer<typeof AdjustBudgetDtoSchema>;
//# sourceMappingURL=AdjustBudgetDto.schema.d.ts.map