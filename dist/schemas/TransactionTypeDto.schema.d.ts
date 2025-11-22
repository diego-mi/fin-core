import { z } from "zod";
export declare const TransactionTypeDtoSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    icon: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    createdAt: z.ZodOptional<z.ZodString>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    createdAt?: string | undefined;
    description?: string | null | undefined;
    id?: string | undefined;
    isActive?: boolean | undefined;
    updatedAt?: string | null | undefined;
    color?: string | null | undefined;
    icon?: string | null | undefined;
}, {
    name?: string | null | undefined;
    createdAt?: string | undefined;
    description?: string | null | undefined;
    id?: string | undefined;
    isActive?: boolean | undefined;
    updatedAt?: string | null | undefined;
    color?: string | null | undefined;
    icon?: string | null | undefined;
}>;
export type TransactionTypeDto = z.infer<typeof TransactionTypeDtoSchema>;
//# sourceMappingURL=TransactionTypeDto.schema.d.ts.map