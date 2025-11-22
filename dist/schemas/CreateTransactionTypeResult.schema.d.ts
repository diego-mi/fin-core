import { z } from "zod";
export declare const CreateTransactionTypeResultSchema: z.ZodObject<{
    transactionTypeId: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    icon: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    createdAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    createdAt?: string | undefined;
    description?: string | null | undefined;
    color?: string | null | undefined;
    icon?: string | null | undefined;
    transactionTypeId?: string | undefined;
}, {
    name?: string | null | undefined;
    createdAt?: string | undefined;
    description?: string | null | undefined;
    color?: string | null | undefined;
    icon?: string | null | undefined;
    transactionTypeId?: string | undefined;
}>;
export type CreateTransactionTypeResult = z.infer<typeof CreateTransactionTypeResultSchema>;
//# sourceMappingURL=CreateTransactionTypeResult.schema.d.ts.map