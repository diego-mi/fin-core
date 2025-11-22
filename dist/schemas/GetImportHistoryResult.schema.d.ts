import { z } from "zod";
export declare const GetImportHistoryResultSchema: z.ZodObject<{
    importAttempts: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        fileName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        totalTransactions: z.ZodOptional<z.ZodNumber>;
        importedCount: z.ZodOptional<z.ZodNumber>;
        duplicatesCount: z.ZodOptional<z.ZodNumber>;
        errorsCount: z.ZodOptional<z.ZodNumber>;
        status: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
        detectedBankName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        createdAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        status?: {} | undefined;
        createdAt?: string | undefined;
        id?: string | undefined;
        importedCount?: number | undefined;
        errorsCount?: number | undefined;
        fileName?: string | null | undefined;
        totalTransactions?: number | undefined;
        duplicatesCount?: number | undefined;
        detectedBankName?: string | null | undefined;
    }, {
        status?: {} | undefined;
        createdAt?: string | undefined;
        id?: string | undefined;
        importedCount?: number | undefined;
        errorsCount?: number | undefined;
        fileName?: string | null | undefined;
        totalTransactions?: number | undefined;
        duplicatesCount?: number | undefined;
        detectedBankName?: string | null | undefined;
    }>, "many">>>;
    totalCount: z.ZodOptional<z.ZodNumber>;
    page: z.ZodOptional<z.ZodNumber>;
    pageSize: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    totalCount?: number | undefined;
    page?: number | undefined;
    pageSize?: number | undefined;
    importAttempts?: {
        status?: {} | undefined;
        createdAt?: string | undefined;
        id?: string | undefined;
        importedCount?: number | undefined;
        errorsCount?: number | undefined;
        fileName?: string | null | undefined;
        totalTransactions?: number | undefined;
        duplicatesCount?: number | undefined;
        detectedBankName?: string | null | undefined;
    }[] | null | undefined;
}, {
    totalCount?: number | undefined;
    page?: number | undefined;
    pageSize?: number | undefined;
    importAttempts?: {
        status?: {} | undefined;
        createdAt?: string | undefined;
        id?: string | undefined;
        importedCount?: number | undefined;
        errorsCount?: number | undefined;
        fileName?: string | null | undefined;
        totalTransactions?: number | undefined;
        duplicatesCount?: number | undefined;
        detectedBankName?: string | null | undefined;
    }[] | null | undefined;
}>;
export type GetImportHistoryResult = z.infer<typeof GetImportHistoryResultSchema>;
//# sourceMappingURL=GetImportHistoryResult.schema.d.ts.map