import type { HttpClient } from "../http/HttpClient";
export declare class ImportsApi {
    private http;
    constructor(http: HttpClient);
    post__api_transactions_imports_upload(data: any): Promise<import("..").HttpResponse<unknown>>;
    post__api_transactions_imports__importAttemptId__confirm(importAttemptId: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    get__api_transactions_imports_preview__importAttemptId_(importAttemptId: string): Promise<import("..").HttpResponse<unknown>>;
    get__api_transactions_imports_history(): Promise<import("..").HttpResponse<unknown>>;
}
//# sourceMappingURL=ImportsApi.d.ts.map