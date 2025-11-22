export interface IImportsService {
    post__api_transactions_imports_upload(dto: any): Promise<any>;
    post__api_transactions_imports__importAttemptId__confirm(importAttemptId: string, dto: any): Promise<any>;
    get__api_transactions_imports_preview__importAttemptId_(importAttemptId: string): Promise<any>;
    get__api_transactions_imports_history(): Promise<any>;
}
//# sourceMappingURL=IImportsService.d.ts.map