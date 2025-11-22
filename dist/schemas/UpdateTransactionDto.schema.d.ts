import { z } from "zod";
export declare const UpdateTransactionDtoSchema: z.ZodObject<{
    amount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    date: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    categoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    transactionTypeId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    bankAccountId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    status?: string | null | undefined;
    categoryId?: string | null | undefined;
    amount?: number | null | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    date?: string | null | undefined;
    transactionTypeId?: string | null | undefined;
    bankAccountId?: string | null | undefined;
}, {
    status?: string | null | undefined;
    categoryId?: string | null | undefined;
    amount?: number | null | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    date?: string | null | undefined;
    transactionTypeId?: string | null | undefined;
    bankAccountId?: string | null | undefined;
}>;
export type UpdateTransactionDto = z.infer<typeof UpdateTransactionDtoSchema>;
//# sourceMappingURL=UpdateTransactionDto.schema.d.ts.map