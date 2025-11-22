import { z } from "zod";
export declare const AddSplitToTransactionResultSchema: z.ZodObject<{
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
export type AddSplitToTransactionResult = z.infer<typeof AddSplitToTransactionResultSchema>;
//# sourceMappingURL=AddSplitToTransactionResult.schema.d.ts.map