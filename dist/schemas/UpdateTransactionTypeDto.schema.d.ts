import { z } from "zod";
export declare const UpdateTransactionTypeDtoSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    icon: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    description?: string | null | undefined;
    color?: string | null | undefined;
    icon?: string | null | undefined;
}, {
    name?: string | null | undefined;
    description?: string | null | undefined;
    color?: string | null | undefined;
    icon?: string | null | undefined;
}>;
export type UpdateTransactionTypeDto = z.infer<typeof UpdateTransactionTypeDtoSchema>;
//# sourceMappingURL=UpdateTransactionTypeDto.schema.d.ts.map