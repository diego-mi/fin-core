export class ProjectsService {
    api;
    constructor(api) {
        this.api = api;
    }
    async post__api_Projects(dto) {
        return await this.api.post__api_Projects(dto);
    }
    async get__api_Projects() {
        return await this.api.get__api_Projects();
    }
    async get__api_Projects__id_(id) {
        return await this.api.get__api_Projects__id_(id);
    }
    async put__api_Projects__id_(id, dto) {
        return await this.api.put__api_Projects__id_(id, dto);
    }
    async delete__api_Projects__id_(id) {
        return await this.api.delete__api_Projects__id_(id);
    }
}
//# sourceMappingURL=ProjectsService.js.map