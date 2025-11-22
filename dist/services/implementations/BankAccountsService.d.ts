import type { IBankAccountsService } from "../interfaces/IBankAccountsService";
import { BankAccountsApi } from "../../api/BankAccountsApi";
export declare class BankAccountsService implements IBankAccountsService {
    private api;
    constructor(api: BankAccountsApi);
    post__api_bank_accounts(dto: any): Promise<import("../..").HttpResponse<unknown>>;
    get__api_bank_accounts(): Promise<import("../..").HttpResponse<unknown>>;
    get__api_bank_accounts__id_(id: string): Promise<import("../..").HttpResponse<unknown>>;
    put__api_bank_accounts__id_(id: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    delete__api_bank_accounts__id_(id: string): Promise<import("../..").HttpResponse<unknown>>;
}
//# sourceMappingURL=BankAccountsService.d.ts.map