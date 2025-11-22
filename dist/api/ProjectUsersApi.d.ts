import type { HttpClient } from "../http/HttpClient";
export declare class ProjectUsersApi {
    private http;
    constructor(http: HttpClient);
    post__api_projects__projectId__users(projectId: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    get__api_projects__projectId__users(projectId: string): Promise<import("..").HttpResponse<unknown>>;
    put__api_projects__projectId__users__userId_(projectId: string, userId: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    delete__api_projects__projectId__users__userId_(projectId: string, userId: string): Promise<import("..").HttpResponse<unknown>>;
}
//# sourceMappingURL=ProjectUsersApi.d.ts.map