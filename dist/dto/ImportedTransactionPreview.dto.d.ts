import type { ImportStatus } from "./ImportStatus.dto";
export type ImportedTransactionPreview = {
    id?: string;
    description?: string;
    amount?: number;
    date?: string;
    rawDescription?: string;
    rawAmount?: string;
    rawDate?: string;
    status?: ImportStatus;
    transactionTypeId?: string;
    transactionTypeName?: string;
    categoryId?: string;
    categoryName?: string;
    isDuplicate?: boolean;
    duplicateTransactionId?: string;
};
//# sourceMappingURL=ImportedTransactionPreview.dto.d.ts.map