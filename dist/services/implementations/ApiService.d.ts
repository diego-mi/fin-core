import type { IApiService } from "../interfaces/IApiService";
import { ApiApi } from "../../api/ApiApi";
export declare class ApiService implements IApiService {
    private api;
    constructor(api: ApiApi);
    get__(): Promise<import("../..").HttpResponse<unknown>>;
}
//# sourceMappingURL=ApiService.d.ts.map