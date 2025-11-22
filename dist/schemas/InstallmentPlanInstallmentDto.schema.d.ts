import { z } from "zod";
export declare const InstallmentPlanInstallmentDtoSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    installmentPlanId: z.ZodOptional<z.ZodString>;
    number: z.ZodOptional<z.ZodNumber>;
    dueDate: z.ZodOptional<z.ZodString>;
    principalAmount: z.ZodOptional<z.ZodNumber>;
    interestAmount: z.ZodOptional<z.ZodNumber>;
    totalAmount: z.ZodOptional<z.ZodNumber>;
    remainingBalance: z.ZodOptional<z.ZodNumber>;
    status: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    paidAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    paidAmount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    createdAt: z.ZodOptional<z.ZodString>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    number?: number | undefined;
    status?: string | null | undefined;
    createdAt?: string | undefined;
    paidAmount?: number | null | undefined;
    paidAt?: string | null | undefined;
    installmentPlanId?: string | undefined;
    id?: string | undefined;
    isActive?: boolean | undefined;
    updatedAt?: string | null | undefined;
    dueDate?: string | undefined;
    principalAmount?: number | undefined;
    interestAmount?: number | undefined;
    totalAmount?: number | undefined;
    remainingBalance?: number | undefined;
}, {
    number?: number | undefined;
    status?: string | null | undefined;
    createdAt?: string | undefined;
    paidAmount?: number | null | undefined;
    paidAt?: string | null | undefined;
    installmentPlanId?: string | undefined;
    id?: string | undefined;
    isActive?: boolean | undefined;
    updatedAt?: string | null | undefined;
    dueDate?: string | undefined;
    principalAmount?: number | undefined;
    interestAmount?: number | undefined;
    totalAmount?: number | undefined;
    remainingBalance?: number | undefined;
}>;
export type InstallmentPlanInstallmentDto = z.infer<typeof InstallmentPlanInstallmentDtoSchema>;
//# sourceMappingURL=InstallmentPlanInstallmentDto.schema.d.ts.map