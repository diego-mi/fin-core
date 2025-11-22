import type { HttpClient } from "../http/HttpClient";
export declare class BankAccountsApi {
    private http;
    constructor(http: HttpClient);
    post__api_bank_accounts(data: any): Promise<import("..").HttpResponse<unknown>>;
    get__api_bank_accounts(): Promise<import("..").HttpResponse<unknown>>;
    get__api_bank_accounts__id_(id: string): Promise<import("..").HttpResponse<unknown>>;
    put__api_bank_accounts__id_(id: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    delete__api_bank_accounts__id_(id: string): Promise<import("..").HttpResponse<unknown>>;
}
//# sourceMappingURL=BankAccountsApi.d.ts.map