import type { HttpClient } from "../http/HttpClient";
export declare class TransactionsApi {
    private http;
    constructor(http: HttpClient);
    post__api_Transactions(data: any): Promise<import("..").HttpResponse<unknown>>;
    get__api_Transactions(): Promise<import("..").HttpResponse<unknown>>;
    get__api_Transactions__id_(id: string): Promise<import("..").HttpResponse<unknown>>;
    put__api_Transactions__id_(id: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    delete__api_Transactions__id_(id: string): Promise<import("..").HttpResponse<unknown>>;
    post__api_Transactions_split(data: any): Promise<import("..").HttpResponse<unknown>>;
    get__api_Transactions__id__splits(id: string): Promise<import("..").HttpResponse<unknown>>;
    post__api_Transactions__id__splits(id: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    put__api_Transactions__id__splits__splitId_(id: string, splitId: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    delete__api_Transactions__id__splits__splitId_(id: string, splitId: string): Promise<import("..").HttpResponse<unknown>>;
}
//# sourceMappingURL=TransactionsApi.d.ts.map