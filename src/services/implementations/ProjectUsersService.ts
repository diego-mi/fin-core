import type { IProjectUsersService } from "../interfaces/IProjectUsersService";
import { ProjectUsersApi } from "../../api/ProjectUsersApi";

export class ProjectUsersService implements IProjectUsersService {
  constructor(private api: ProjectUsersApi) {}

  async post__api_projects__projectId__users(projectId: string, dto: any) {
    return await this.api.post__api_projects__projectId__users(projectId, dto);
  }

  async get__api_projects__projectId__users(projectId: string) {
    return await this.api.get__api_projects__projectId__users(projectId);
  }

  async put__api_projects__projectId__users__userId_(projectId: string, userId: string, dto: any) {
    return await this.api.put__api_projects__projectId__users__userId_(projectId, userId, dto);
  }

  async delete__api_projects__projectId__users__userId_(projectId: string, userId: string) {
    return await this.api.delete__api_projects__projectId__users__userId_(projectId, userId);
  }

}