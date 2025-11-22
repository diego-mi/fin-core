import { z } from "zod";
export declare const CreateTransactionSplitResultSchema: z.ZodObject<{
    transactionId: z.ZodOptional<z.ZodString>;
    splits: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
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
    }>, "many">>>;
}, "strip", z.ZodTypeAny, {
    transactionId?: string | undefined;
    splits?: {
        categoryId?: string | null | undefined;
        amount?: number | undefined;
        description?: string | null | undefined;
        order?: number | undefined;
        splitId?: string | undefined;
        currency?: {} | undefined;
    }[] | null | undefined;
}, {
    transactionId?: string | undefined;
    splits?: {
        categoryId?: string | null | undefined;
        amount?: number | undefined;
        description?: string | null | undefined;
        order?: number | undefined;
        splitId?: string | undefined;
        currency?: {} | undefined;
    }[] | null | undefined;
}>;
export type CreateTransactionSplitResult = z.infer<typeof CreateTransactionSplitResultSchema>;
//# sourceMappingURL=CreateTransactionSplitResult.schema.d.ts.map