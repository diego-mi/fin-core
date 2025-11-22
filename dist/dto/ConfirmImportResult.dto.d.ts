import type { ImportedTransactionPreview } from "./ImportedTransactionPreview.dto";
export type ConfirmImportResult = {
    importAttemptId?: string;
    status?: string;
    message?: string;
    importedCount?: number;
    rejectedCount?: number;
    errorsCount?: number;
    transactions?: ImportedTransactionPreview[];
};
//# sourceMappingURL=ConfirmImportResult.dto.d.ts.map