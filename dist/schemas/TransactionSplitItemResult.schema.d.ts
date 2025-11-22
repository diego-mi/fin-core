import { z } from "zod";
export declare const TransactionSplitItemResultSchema: z.ZodObject<{
    splitId: z.ZodOptional<z.ZodString>;
    amount: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    categoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    order: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    categoryId?: string | null | undefined;
    amount?: number | undefined;
    description?: string | null | undefined;
    order?: number | undefined;
    splitId?: string | undefined;
    currency?: {} | undefined;
}, {
    categoryId?: string | null | undefined;
    amount?: number | undefined;
    description?: string | null | undefined;
    order?: number | undefined;
    splitId?: string | undefined;
    currency?: {} | undefined;
}>;
export type TransactionSplitItemResult = z.infer<typeof TransactionSplitItemResultSchema>;
//# sourceMappingURL=TransactionSplitItemResult.schema.d.ts.map