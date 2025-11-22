import type { IRecurringTransactionsService } from "../interfaces/IRecurringTransactionsService";
import { RecurringTransactionsApi } from "../../api/RecurringTransactionsApi";
export declare class RecurringTransactionsService implements IRecurringTransactionsService {
    private api;
    constructor(api: RecurringTransactionsApi);
    put__api_RecurringTransactions__id_(id: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    get__api_RecurringTransactions_mandatory(): Promise<import("../..").HttpResponse<unknown>>;
}
//# sourceMappingURL=RecurringTransactionsService.d.ts.map