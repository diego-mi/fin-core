export class ProjectUsersApi {
    http;
    constructor(http) {
        this.http = http;
    }
    async post__api_projects__projectId__users(projectId, data) {
        const res = await this.http.post(`/api/projects/${projectId}/users`, data);
        return res; // expected InviteUserResult
    }
    async get__api_projects__projectId__users(projectId) {
        const res = await this.http.get(`/api/projects/${projectId}/users`);
        return res; // expected GetProjectUsersResult
    }
    async put__api_projects__projectId__users__userId_(projectId, userId, data) {
        const res = await this.http.put(`/api/projects/${projectId}/users/${userId}`, data);
        return res; // expected UpdateUserPermissionResult
    }
    async delete__api_projects__projectId__users__userId_(projectId, userId) {
        const res = await this.http.delete(`/api/projects/${projectId}/users/${userId}`);
        return res; // expected any
    }
}
//# sourceMappingURL=ProjectUsersApi.js.map