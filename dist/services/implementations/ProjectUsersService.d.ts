import type { IProjectUsersService } from "../interfaces/IProjectUsersService";
import { ProjectUsersApi } from "../../api/ProjectUsersApi";
export declare class ProjectUsersService implements IProjectUsersService {
    private api;
    constructor(api: ProjectUsersApi);
    post__api_projects__projectId__users(projectId: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    get__api_projects__projectId__users(projectId: string): Promise<import("../..").HttpResponse<unknown>>;
    put__api_projects__projectId__users__userId_(projectId: string, userId: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    delete__api_projects__projectId__users__userId_(projectId: string, userId: string): Promise<import("../..").HttpResponse<unknown>>;
}
//# sourceMappingURL=ProjectUsersService.d.ts.map