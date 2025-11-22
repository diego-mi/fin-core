import type { HttpClient } from "../http/HttpClient";
export declare class TransactionTypesApi {
    private http;
    constructor(http: HttpClient);
    post__api_transaction_types(data: any): Promise<import("..").HttpResponse<unknown>>;
    get__api_transaction_types(): Promise<import("..").HttpResponse<unknown>>;
    get__api_transaction_types__id_(id: string): Promise<import("..").HttpResponse<unknown>>;
    put__api_transaction_types__id_(id: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    delete__api_transaction_types__id_(id: string): Promise<import("..").HttpResponse<unknown>>;
}
//# sourceMappingURL=TransactionTypesApi.d.ts.map