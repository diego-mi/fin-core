import { z } from "zod";
export declare const UpdateTransactionSplitResultSchema: z.ZodObject<{
    splitId: z.ZodOptional<z.ZodString>;
    transactionId: z.ZodOptional<z.ZodString>;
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
    transactionId?: string | undefined;
    currency?: {} | undefined;
}, {
    categoryId?: string | null | undefined;
    amount?: number | undefined;
    description?: string | null | undefined;
    order?: number | undefined;
    splitId?: string | undefined;
    transactionId?: string | undefined;
    currency?: {} | undefined;
}>;
export type UpdateTransactionSplitResult = z.infer<typeof UpdateTransactionSplitResultSchema>;
//# sourceMappingURL=UpdateTransactionSplitResult.schema.d.ts.map