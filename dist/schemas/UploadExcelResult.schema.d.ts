import { z } from "zod";
export declare const UploadExcelResultSchema: z.ZodObject<{
    importAttemptId: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    message: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    message?: string | null | undefined;
    status?: string | null | undefined;
    importAttemptId?: string | undefined;
}, {
    message?: string | null | undefined;
    status?: string | null | undefined;
    importAttemptId?: string | undefined;
}>;
export type UploadExcelResult = z.infer<typeof UploadExcelResultSchema>;
//# sourceMappingURL=UploadExcelResult.schema.d.ts.map