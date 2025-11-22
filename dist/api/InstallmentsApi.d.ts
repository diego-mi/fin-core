import type { HttpClient } from "../http/HttpClient";
export declare class InstallmentsApi {
    private http;
    constructor(http: HttpClient);
    post__api_Installments_transactions__transactionId__simulate(transactionId: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    post__api_Installments_transactions__transactionId_(transactionId: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    get__api_Installments_plans__id_(id: string): Promise<import("..").HttpResponse<unknown>>;
    delete__api_Installments_plans__id_(id: string): Promise<import("..").HttpResponse<unknown>>;
    post__api_Installments__id__pay(id: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    post__api_Installments_plans__id__anticipate(id: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    get__api_Installments_plans(): Promise<import("..").HttpResponse<unknown>>;
    get__api_Installments_plans__id__installments(id: string): Promise<import("..").HttpResponse<unknown>>;
}
//# sourceMappingURL=InstallmentsApi.d.ts.map