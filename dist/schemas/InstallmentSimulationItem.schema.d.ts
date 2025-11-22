import { z } from "zod";
export declare const InstallmentSimulationItemSchema: z.ZodObject<{
    number: z.ZodOptional<z.ZodNumber>;
    dueDate: z.ZodOptional<z.ZodString>;
    principalAmount: z.ZodOptional<z.ZodNumber>;
    interestAmount: z.ZodOptional<z.ZodNumber>;
    totalAmount: z.ZodOptional<z.ZodNumber>;
    remainingBalance: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    number?: number | undefined;
    dueDate?: string | undefined;
    principalAmount?: number | undefined;
    interestAmount?: number | undefined;
    totalAmount?: number | undefined;
    remainingBalance?: number | undefined;
}, {
    number?: number | undefined;
    dueDate?: string | undefined;
    principalAmount?: number | undefined;
    interestAmount?: number | undefined;
    totalAmount?: number | undefined;
    remainingBalance?: number | undefined;
}>;
export type InstallmentSimulationItem = z.infer<typeof InstallmentSimulationItemSchema>;
//# sourceMappingURL=InstallmentSimulationItem.schema.d.ts.map