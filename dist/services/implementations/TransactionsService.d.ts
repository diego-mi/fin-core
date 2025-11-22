import type { ITransactionsService } from "../interfaces/ITransactionsService";
import { TransactionsApi } from "../../api/TransactionsApi";
export declare class TransactionsService implements ITransactionsService {
    private api;
    constructor(api: TransactionsApi);
    post__api_Transactions(dto: any): Promise<import("../..").HttpResponse<unknown>>;
    get__api_Transactions(): Promise<import("../..").HttpResponse<unknown>>;
    get__api_Transactions__id_(id: string): Promise<import("../..").HttpResponse<unknown>>;
    put__api_Transactions__id_(id: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    delete__api_Transactions__id_(id: string): Promise<import("../..").HttpResponse<unknown>>;
    post__api_Transactions_split(dto: any): Promise<import("../..").HttpResponse<unknown>>;
    get__api_Transactions__id__splits(id: string): Promise<import("../..").HttpResponse<unknown>>;
    post__api_Transactions__id__splits(id: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    put__api_Transactions__id__splits__splitId_(id: string, splitId: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    delete__api_Transactions__id__splits__splitId_(id: string, splitId: string): Promise<import("../..").HttpResponse<unknown>>;
}
//# sourceMappingURL=TransactionsService.d.ts.map