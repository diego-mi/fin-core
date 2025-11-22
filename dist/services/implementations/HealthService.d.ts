import type { IHealthService } from "../interfaces/IHealthService";
import { HealthApi } from "../../api/HealthApi";
export declare class HealthService implements IHealthService {
    private api;
    constructor(api: HealthApi);
    get__api_Health(): Promise<import("../..").HttpResponse<unknown>>;
}
//# sourceMappingURL=HealthService.d.ts.map