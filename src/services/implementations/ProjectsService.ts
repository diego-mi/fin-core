import type { IProjectsService } from "../interfaces/IProjectsService";
import { ProjectsApi } from "../../api/ProjectsApi";

export class ProjectsService implements IProjectsService {
  constructor(private api: ProjectsApi) {}

  async post__api_Projects(dto: any) {
    return await this.api.post__api_Projects(dto);
  }

  async get__api_Projects() {
    return await this.api.get__api_Projects();
  }

  async get__api_Projects__id_(id: string) {
    return await this.api.get__api_Projects__id_(id);
  }

  async put__api_Projects__id_(id: string, dto: any) {
    return await this.api.put__api_Projects__id_(id, dto);
  }

  async delete__api_Projects__id_(id: string) {
    return await this.api.delete__api_Projects__id_(id);
  }

}