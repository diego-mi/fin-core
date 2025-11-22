export class ImportsApi {
    http;
    constructor(http) {
        this.http = http;
    }
    async post__api_transactions_imports_upload(data) {
        const res = await this.http.post(`/api/transactions/imports/upload`, data);
        return res; // expected UploadExcelResult
    }
    async post__api_transactions_imports__importAttemptId__confirm(importAttemptId, data) {
        const res = await this.http.post(`/api/transactions/imports/${importAttemptId}/confirm`, data);
        return res; // expected ConfirmImportResult
    }
    async get__api_transactions_imports_preview__importAttemptId_(importAttemptId) {
        const res = await this.http.get(`/api/transactions/imports/preview/${importAttemptId}`);
        return res; // expected GetImportPreviewResult
    }
    async get__api_transactions_imports_history() {
        const res = await this.http.get(`/api/transactions/imports/history`);
        return res; // expected GetImportHistoryResult
    }
}
//# sourceMappingURL=ImportsApi.js.map