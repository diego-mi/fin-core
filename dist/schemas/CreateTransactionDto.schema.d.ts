import { z } from "zod";
export declare const CreateTransactionDtoSchema: z.ZodObject<{
    amount: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    date: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    categoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    transactionTypeId: z.ZodOptional<z.ZodString>;
    bankAccountId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    status?: string | null | undefined;
    categoryId?: string | null | undefined;
    amount?: number | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    projectId?: string | undefined;
    date?: string | undefined;
    transactionTypeId?: string | undefined;
    bankAccountId?: string | undefined;
}, {
    status?: string | null | undefined;
    categoryId?: string | null | undefined;
    amount?: number | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    projectId?: string | undefined;
    date?: string | undefined;
    transactionTypeId?: string | undefined;
    bankAccountId?: string | undefined;
}>;
export type CreateTransactionDto = z.infer<typeof CreateTransactionDtoSchema>;
//# sourceMappingURL=CreateTransactionDto.schema.d.ts.map