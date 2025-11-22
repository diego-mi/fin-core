import type { IBudgetsService } from "../interfaces/IBudgetsService";
import { BudgetsApi } from "../../api/BudgetsApi";
export declare class BudgetsService implements IBudgetsService {
    private api;
    constructor(api: BudgetsApi);
    post__api_budgets(dto: any): Promise<import("../..").HttpResponse<unknown>>;
    get__api_budgets(): Promise<import("../..").HttpResponse<unknown>>;
    put__api_budgets__id_(id: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    put__api_budgets__id__apply_method(id: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    put__api_budgets__id__adjust(id: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    put__api_budgets_batch(dto: any): Promise<import("../..").HttpResponse<unknown>>;
    post__api_budgets_batch(dto: any): Promise<import("../..").HttpResponse<unknown>>;
}
//# sourceMappingURL=BudgetsService.d.ts.map