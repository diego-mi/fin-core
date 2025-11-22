import type { ImportStatus } from "./ImportStatus.dto";
export type ImportAttemptDto = {
    id?: string;
    fileName?: string;
    totalTransactions?: number;
    importedCount?: number;
    duplicatesCount?: number;
    errorsCount?: number;
    status?: ImportStatus;
    detectedBankName?: string;
    createdAt?: string;
};
//# sourceMappingURL=ImportAttemptDto.dto.d.ts.map