import type { HttpClient } from "../http/HttpClient";
export declare class BudgetsApi {
    private http;
    constructor(http: HttpClient);
    post__api_budgets(data: any): Promise<import("..").HttpResponse<unknown>>;
    get__api_budgets(): Promise<import("..").HttpResponse<unknown>>;
    put__api_budgets__id_(id: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    put__api_budgets__id__apply_method(id: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    put__api_budgets__id__adjust(id: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    put__api_budgets_batch(data: any): Promise<import("..").HttpResponse<unknown>>;
    post__api_budgets_batch(data: any): Promise<import("..").HttpResponse<unknown>>;
}
//# sourceMappingURL=BudgetsApi.d.ts.map