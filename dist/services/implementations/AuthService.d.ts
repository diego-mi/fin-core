import type { IAuthService } from "../interfaces/IAuthService";
import { AuthApi } from "../../api/AuthApi";
export declare class AuthService implements IAuthService {
    private api;
    constructor(api: AuthApi);
    post__api_Auth_register(dto: any): Promise<import("../..").HttpResponse<unknown>>;
    post__api_Auth_login(dto: any): Promise<import("../..").HttpResponse<unknown>>;
    get__api_Auth_me(): Promise<import("../..").HttpResponse<unknown>>;
}
//# sourceMappingURL=AuthService.d.ts.map