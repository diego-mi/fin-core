import { z } from "zod";
export declare const UpdateTransactionSplitDtoSchema: z.ZodObject<{
    amount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    categoryId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    order: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    categoryId?: string | null | undefined;
    amount?: number | null | undefined;
    description?: string | null | undefined;
    order?: number | null | undefined;
}, {
    categoryId?: string | null | undefined;
    amount?: number | null | undefined;
    description?: string | null | undefined;
    order?: number | null | undefined;
}>;
export type UpdateTransactionSplitDto = z.infer<typeof UpdateTransactionSplitDtoSchema>;
//# sourceMappingURL=UpdateTransactionSplitDto.schema.d.ts.map