export class ImportsService {
    api;
    constructor(api) {
        this.api = api;
    }
    async post__api_transactions_imports_upload(dto) {
        return await this.api.post__api_transactions_imports_upload(dto);
    }
    async post__api_transactions_imports__importAttemptId__confirm(importAttemptId, dto) {
        return await this.api.post__api_transactions_imports__importAttemptId__confirm(importAttemptId, dto);
    }
    async get__api_transactions_imports_preview__importAttemptId_(importAttemptId) {
        return await this.api.get__api_transactions_imports_preview__importAttemptId_(importAttemptId);
    }
    async get__api_transactions_imports_history() {
        return await this.api.get__api_transactions_imports_history();
    }
}
//# sourceMappingURL=ImportsService.js.map