import type { IProjectsService } from "../interfaces/IProjectsService";
import { ProjectsApi } from "../../api/ProjectsApi";
export declare class ProjectsService implements IProjectsService {
    private api;
    constructor(api: ProjectsApi);
    post__api_Projects(dto: any): Promise<import("../..").HttpResponse<unknown>>;
    get__api_Projects(): Promise<import("../..").HttpResponse<unknown>>;
    get__api_Projects__id_(id: string): Promise<import("../..").HttpResponse<unknown>>;
    put__api_Projects__id_(id: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    delete__api_Projects__id_(id: string): Promise<import("../..").HttpResponse<unknown>>;
}
//# sourceMappingURL=ProjectsService.d.ts.map