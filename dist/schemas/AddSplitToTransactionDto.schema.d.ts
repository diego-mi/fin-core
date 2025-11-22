import { z } from "zod";
export declare const AddSplitToTransactionDtoSchema: z.ZodObject<{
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
}>;
export type AddSplitToTransactionDto = z.infer<typeof AddSplitToTransactionDtoSchema>;
//# sourceMappingURL=AddSplitToTransactionDto.schema.d.ts.map