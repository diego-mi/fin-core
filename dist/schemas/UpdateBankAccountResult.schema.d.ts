import { z } from "zod";
export declare const UpdateBankAccountResultSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    bankName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    agency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    accountNumber: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    initialBalance: z.ZodOptional<z.ZodNumber>;
    projectId: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    createdAt: z.ZodOptional<z.ZodString>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    createdAt?: string | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    id?: string | undefined;
    bankName?: string | null | undefined;
    agency?: string | null | undefined;
    accountNumber?: string | null | undefined;
    initialBalance?: number | undefined;
    projectId?: string | undefined;
    isActive?: boolean | undefined;
    updatedAt?: string | null | undefined;
}, {
    name?: string | null | undefined;
    createdAt?: string | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    id?: string | undefined;
    bankName?: string | null | undefined;
    agency?: string | null | undefined;
    accountNumber?: string | null | undefined;
    initialBalance?: number | undefined;
    projectId?: string | undefined;
    isActive?: boolean | undefined;
    updatedAt?: string | null | undefined;
}>;
export type UpdateBankAccountResult = z.infer<typeof UpdateBankAccountResultSchema>;
//# sourceMappingURL=UpdateBankAccountResult.schema.d.ts.map