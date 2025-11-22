import type { HttpClient } from "../http/HttpClient";
export declare class ProjectsApi {
    private http;
    constructor(http: HttpClient);
    post__api_Projects(data: any): Promise<import("..").HttpResponse<unknown>>;
    get__api_Projects(): Promise<import("..").HttpResponse<unknown>>;
    get__api_Projects__id_(id: string): Promise<import("..").HttpResponse<unknown>>;
    put__api_Projects__id_(id: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    delete__api_Projects__id_(id: string): Promise<import("..").HttpResponse<unknown>>;
}
//# sourceMappingURL=ProjectsApi.d.ts.map