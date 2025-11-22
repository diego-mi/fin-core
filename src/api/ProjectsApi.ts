import type { HttpClient } from "../http/HttpClient";

export class ProjectsApi {
  constructor(private http: HttpClient) {}

  async post__api_Projects(data: any) {
    const res = await this.http.post(`/api/Projects`, data);
    return res; // expected CreateProjectResultApiResponse
  }

  async get__api_Projects() {
    const res = await this.http.get(`/api/Projects`);
    return res; // expected GetProjectsResultApiResponse
  }

  async get__api_Projects__id_(id: string) {
    const res = await this.http.get(`/api/Projects/${id}`);
    return res; // expected ProjectDtoApiResponse
  }

  async put__api_Projects__id_(id: string, data: any) {
    const res = await this.http.put(`/api/Projects/${id}`, data);
    return res; // expected UpdateProjectResultApiResponse
  }

  async delete__api_Projects__id_(id: string) {
    const res = await this.http.delete(`/api/Projects/${id}`);
    return res; // expected any
  }

}