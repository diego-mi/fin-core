import type { IImportsService } from "../interfaces/IImportsService";
import { ImportsApi } from "../../api/ImportsApi";
export declare class ImportsService implements IImportsService {
    private api;
    constructor(api: ImportsApi);
    post__api_transactions_imports_upload(dto: any): Promise<import("../..").HttpResponse<unknown>>;
    post__api_transactions_imports__importAttemptId__confirm(importAttemptId: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    get__api_transactions_imports_preview__importAttemptId_(importAttemptId: string): Promise<import("../..").HttpResponse<unknown>>;
    get__api_transactions_imports_history(): Promise<import("../..").HttpResponse<unknown>>;
}
//# sourceMappingURL=ImportsService.d.ts.map