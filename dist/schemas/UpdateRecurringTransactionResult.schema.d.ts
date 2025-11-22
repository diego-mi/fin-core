import { z } from "zod";
export declare const UpdateRecurringTransactionResultSchema: z.ZodObject<{
    recurringTransactionId: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    amount: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    categoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    mandatoryReason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    categoryId?: string | null | undefined;
    amount?: number | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    updatedAt?: string | null | undefined;
    isMandatory?: boolean | undefined;
    mandatoryReason?: string | null | undefined;
    recurringTransactionId?: string | undefined;
}, {
    categoryId?: string | null | undefined;
    amount?: number | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    updatedAt?: string | null | undefined;
    isMandatory?: boolean | undefined;
    mandatoryReason?: string | null | undefined;
    recurringTransactionId?: string | undefined;
}>;
export type UpdateRecurringTransactionResult = z.infer<typeof UpdateRecurringTransactionResultSchema>;
//# sourceMappingURL=UpdateRecurringTransactionResult.schema.d.ts.map