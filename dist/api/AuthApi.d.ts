import type { HttpClient } from "../http/HttpClient";
export declare class AuthApi {
    private http;
    constructor(http: HttpClient);
    post__api_Auth_register(data: any): Promise<import("..").HttpResponse<unknown>>;
    post__api_Auth_login(data: any): Promise<import("..").HttpResponse<unknown>>;
    get__api_Auth_me(): Promise<import("..").HttpResponse<unknown>>;
}
//# sourceMappingURL=AuthApi.d.ts.map