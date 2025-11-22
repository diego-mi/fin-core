import { z } from "zod";
export declare const ConfirmImportDtoSchema: z.ZodObject<{
    transactionIdsToImport: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString, "many">>>;
    transactionIdsToReject: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString, "many">>>;
}, "strip", z.ZodTypeAny, {
    transactionIdsToImport?: string[] | null | undefined;
    transactionIdsToReject?: string[] | null | undefined;
}, {
    transactionIdsToImport?: string[] | null | undefined;
    transactionIdsToReject?: string[] | null | undefined;
}>;
export type ConfirmImportDto = z.infer<typeof ConfirmImportDtoSchema>;
//# sourceMappingURL=ConfirmImportDto.schema.d.ts.map