export class ProjectUsersService {
    api;
    constructor(api) {
        this.api = api;
    }
    async post__api_projects__projectId__users(projectId, dto) {
        return await this.api.post__api_projects__projectId__users(projectId, dto);
    }
    async get__api_projects__projectId__users(projectId) {
        return await this.api.get__api_projects__projectId__users(projectId);
    }
    async put__api_projects__projectId__users__userId_(projectId, userId, dto) {
        return await this.api.put__api_projects__projectId__users__userId_(projectId, userId, dto);
    }
    async delete__api_projects__projectId__users__userId_(projectId, userId) {
        return await this.api.delete__api_projects__projectId__users__userId_(projectId, userId);
    }
}
//# sourceMappingURL=ProjectUsersService.js.map