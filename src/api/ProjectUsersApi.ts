import type { HttpClient } from "../http/HttpClient";

export class ProjectUsersApi {
  constructor(private http: HttpClient) {}

  async post__api_projects__projectId__users(projectId: string, data: any) {
    const res = await this.http.post(`/api/projects/${projectId}/users`, data);
    return res; // expected InviteUserResult
  }

  async get__api_projects__projectId__users(projectId: string) {
    const res = await this.http.get(`/api/projects/${projectId}/users`);
    return res; // expected GetProjectUsersResult
  }

  async put__api_projects__projectId__users__userId_(projectId: string, userId: string, data: any) {
    const res = await this.http.put(`/api/projects/${projectId}/users/${userId}`, data);
    return res; // expected UpdateUserPermissionResult
  }

  async delete__api_projects__projectId__users__userId_(projectId: string, userId: string) {
    const res = await this.http.delete(`/api/projects/${projectId}/users/${userId}`);
    return res; // expected any
  }

}