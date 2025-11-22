import type { HttpClient } from "../http/HttpClient";
export declare class HealthApi {
    private http;
    constructor(http: HttpClient);
    get__api_Health(): Promise<import("..").HttpResponse<unknown>>;
}
//# sourceMappingURL=HealthApi.d.ts.map