import type { HttpClient } from "../http/HttpClient";
export declare class RecurringTransactionsApi {
    private http;
    constructor(http: HttpClient);
    put__api_RecurringTransactions__id_(id: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    get__api_RecurringTransactions_mandatory(): Promise<import("..").HttpResponse<unknown>>;
}
//# sourceMappingURL=RecurringTransactionsApi.d.ts.map