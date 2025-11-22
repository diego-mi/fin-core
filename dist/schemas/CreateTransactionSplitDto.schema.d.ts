import { z } from "zod";
export declare const CreateTransactionSplitDtoSchema: z.ZodObject<{
    amount: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    date: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    transactionTypeId: z.ZodOptional<z.ZodString>;
    bankAccountId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    splits: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        amount: z.ZodOptional<z.ZodNumber>;
        categoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        order: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        categoryId?: string | null | undefined;
        amount?: number | undefined;
        description?: string | null | undefined;
        order?: number | undefined;
    }, {
        categoryId?: string | null | undefined;
        amount?: number | undefined;
        description?: string | null | undefined;
        order?: number | undefined;
    }>, "many">>>;
}, "strip", z.ZodTypeAny, {
    status?: {} | undefined;
    amount?: number | undefined;
    description?: string | null | undefined;
    currency?: {} | undefined;
    projectId?: string | undefined;
    date?: string | undefined;
    transactionTypeId?: string | undefined;
    bankAccountId?: string | undefined;
    splits?: {
        categoryId?: string | null | undefined;
        amount?: number | undefined;
        description?: string | null | undefined;
        order?: number | undefined;
    }[] | null | undefined;
}, {
    status?: {} | undefined;
    amount?: number | undefined;
    description?: string | null | undefined;
    currency?: {} | undefined;
    projectId?: string | undefined;
    date?: string | undefined;
    transactionTypeId?: string | undefined;
    bankAccountId?: string | undefined;
    splits?: {
        categoryId?: string | null | undefined;
        amount?: number | undefined;
        description?: string | null | undefined;
        order?: number | undefined;
    }[] | null | undefined;
}>;
export type CreateTransactionSplitDto = z.infer<typeof CreateTransactionSplitDtoSchema>;
//# sourceMappingURL=CreateTransactionSplitDto.schema.d.ts.map