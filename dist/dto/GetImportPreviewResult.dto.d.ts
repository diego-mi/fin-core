import type { ImportedTransactionPreview } from "./ImportedTransactionPreview.dto";
export type GetImportPreviewResult = {
    importAttemptId?: string;
    fileName?: string;
    totalTransactions?: number;
    importedCount?: number;
    duplicatesCount?: number;
    errorsCount?: number;
    detectedBankName?: string;
    transactions?: ImportedTransactionPreview[];
};
//# sourceMappingURL=GetImportPreviewResult.dto.d.ts.map