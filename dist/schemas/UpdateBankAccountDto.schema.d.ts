import { z } from "zod";
export declare const UpdateBankAccountDtoSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    bankName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    agency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    accountNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    initialBalance: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    bankName?: string | null | undefined;
    agency?: string | null | undefined;
    accountNumber?: string | null | undefined;
    initialBalance?: number | null | undefined;
}, {
    name?: string | null | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    bankName?: string | null | undefined;
    agency?: string | null | undefined;
    accountNumber?: string | null | undefined;
    initialBalance?: number | null | undefined;
}>;
export type UpdateBankAccountDto = z.infer<typeof UpdateBankAccountDtoSchema>;
//# sourceMappingURL=UpdateBankAccountDto.schema.d.ts.map