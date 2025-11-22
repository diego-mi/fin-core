import type { ITransactionTypesService } from "../interfaces/ITransactionTypesService";
import { TransactionTypesApi } from "../../api/TransactionTypesApi";
export declare class TransactionTypesService implements ITransactionTypesService {
    private api;
    constructor(api: TransactionTypesApi);
    post__api_transaction_types(dto: any): Promise<import("../..").HttpResponse<unknown>>;
    get__api_transaction_types(): Promise<import("../..").HttpResponse<unknown>>;
    get__api_transaction_types__id_(id: string): Promise<import("../..").HttpResponse<unknown>>;
    put__api_transaction_types__id_(id: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    delete__api_transaction_types__id_(id: string): Promise<import("../..").HttpResponse<unknown>>;
}
//# sourceMappingURL=TransactionTypesService.d.ts.map