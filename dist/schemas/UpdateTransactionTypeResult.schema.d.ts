import { z } from "zod";
export declare const UpdateTransactionTypeResultSchema: z.ZodObject<{
    transactionTypeId: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    icon: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    description?: string | null | undefined;
    updatedAt?: string | null | undefined;
    color?: string | null | undefined;
    icon?: string | null | undefined;
    transactionTypeId?: string | undefined;
}, {
    name?: string | null | undefined;
    description?: string | null | undefined;
    updatedAt?: string | null | undefined;
    color?: string | null | undefined;
    icon?: string | null | undefined;
    transactionTypeId?: string | undefined;
}>;
export type UpdateTransactionTypeResult = z.infer<typeof UpdateTransactionTypeResultSchema>;
//# sourceMappingURL=UpdateTransactionTypeResult.schema.d.ts.map