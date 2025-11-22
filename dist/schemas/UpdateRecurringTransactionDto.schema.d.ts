import { z } from "zod";
export declare const UpdateRecurringTransactionDtoSchema: z.ZodObject<{
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    amount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    categoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isMandatory: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    mandatoryReason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    categoryId?: string | null | undefined;
    amount?: number | null | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    isMandatory?: boolean | null | undefined;
    mandatoryReason?: string | null | undefined;
}, {
    categoryId?: string | null | undefined;
    amount?: number | null | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    isMandatory?: boolean | null | undefined;
    mandatoryReason?: string | null | undefined;
}>;
export type UpdateRecurringTransactionDto = z.infer<typeof UpdateRecurringTransactionDtoSchema>;
//# sourceMappingURL=UpdateRecurringTransactionDto.schema.d.ts.map