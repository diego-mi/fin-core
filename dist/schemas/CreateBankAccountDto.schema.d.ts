import { z } from "zod";
export declare const CreateBankAccountDtoSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    bankName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    agency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    accountNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    initialBalance: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    bankName?: string | null | undefined;
    agency?: string | null | undefined;
    accountNumber?: string | null | undefined;
    initialBalance?: number | undefined;
    projectId?: string | undefined;
}, {
    name?: string | null | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    bankName?: string | null | undefined;
    agency?: string | null | undefined;
    accountNumber?: string | null | undefined;
    initialBalance?: number | undefined;
    projectId?: string | undefined;
}>;
export type CreateBankAccountDto = z.infer<typeof CreateBankAccountDtoSchema>;
//# sourceMappingURL=CreateBankAccountDto.schema.d.ts.map