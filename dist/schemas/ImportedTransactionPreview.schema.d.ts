import { z } from "zod";
export declare const ImportedTransactionPreviewSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    amount: z.ZodOptional<z.ZodNumber>;
    date: z.ZodOptional<z.ZodString>;
    rawDescription: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rawAmount: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rawDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    transactionTypeId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    transactionTypeName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    categoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    categoryName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isDuplicate: z.ZodOptional<z.ZodBoolean>;
    duplicateTransactionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    status?: {} | undefined;
    categoryId?: string | null | undefined;
    amount?: number | undefined;
    description?: string | null | undefined;
    id?: string | undefined;
    date?: string | undefined;
    rawDescription?: string | null | undefined;
    rawAmount?: string | null | undefined;
    rawDate?: string | null | undefined;
    transactionTypeId?: string | null | undefined;
    transactionTypeName?: string | null | undefined;
    categoryName?: string | null | undefined;
    isDuplicate?: boolean | undefined;
    duplicateTransactionId?: string | null | undefined;
}, {
    status?: {} | undefined;
    categoryId?: string | null | undefined;
    amount?: number | undefined;
    description?: string | null | undefined;
    id?: string | undefined;
    date?: string | undefined;
    rawDescription?: string | null | undefined;
    rawAmount?: string | null | undefined;
    rawDate?: string | null | undefined;
    transactionTypeId?: string | null | undefined;
    transactionTypeName?: string | null | undefined;
    categoryName?: string | null | undefined;
    isDuplicate?: boolean | undefined;
    duplicateTransactionId?: string | null | undefined;
}>;
export type ImportedTransactionPreview = z.infer<typeof ImportedTransactionPreviewSchema>;
//# sourceMappingURL=ImportedTransactionPreview.schema.d.ts.map