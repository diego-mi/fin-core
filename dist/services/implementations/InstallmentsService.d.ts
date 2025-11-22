import type { IInstallmentsService } from "../interfaces/IInstallmentsService";
import { InstallmentsApi } from "../../api/InstallmentsApi";
export declare class InstallmentsService implements IInstallmentsService {
    private api;
    constructor(api: InstallmentsApi);
    post__api_Installments_transactions__transactionId__simulate(transactionId: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    post__api_Installments_transactions__transactionId_(transactionId: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    get__api_Installments_plans__id_(id: string): Promise<import("../..").HttpResponse<unknown>>;
    delete__api_Installments_plans__id_(id: string): Promise<import("../..").HttpResponse<unknown>>;
    post__api_Installments__id__pay(id: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    post__api_Installments_plans__id__anticipate(id: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    get__api_Installments_plans(): Promise<import("../..").HttpResponse<unknown>>;
    get__api_Installments_plans__id__installments(id: string): Promise<import("../..").HttpResponse<unknown>>;
}
//# sourceMappingURL=InstallmentsService.d.ts.map