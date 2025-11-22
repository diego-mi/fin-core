import { z } from "zod";
export declare const InstallmentItemDtoSchema: z.ZodObject<{
    number: z.ZodOptional<z.ZodNumber>;
    dueDate: z.ZodOptional<z.ZodString>;
    principalAmount: z.ZodOptional<z.ZodNumber>;
    interestAmount: z.ZodOptional<z.ZodNumber>;
    totalAmount: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    number?: number | undefined;
    dueDate?: string | undefined;
    principalAmount?: number | undefined;
    interestAmount?: number | undefined;
    totalAmount?: number | undefined;
}, {
    number?: number | undefined;
    dueDate?: string | undefined;
    principalAmount?: number | undefined;
    interestAmount?: number | undefined;
    totalAmount?: number | undefined;
}>;
export type InstallmentItemDto = z.infer<typeof InstallmentItemDtoSchema>;
//# sourceMappingURL=InstallmentItemDto.schema.d.ts.map