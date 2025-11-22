export class ProjectsApi {
    http;
    constructor(http) {
        this.http = http;
    }
    async post__api_Projects(data) {
        const res = await this.http.post(`/api/Projects`, data);
        return res; // expected CreateProjectResultApiResponse
    }
    async get__api_Projects() {
        const res = await this.http.get(`/api/Projects`);
        return res; // expected GetProjectsResultApiResponse
    }
    async get__api_Projects__id_(id) {
        const res = await this.http.get(`/api/Projects/${id}`);
        return res; // expected ProjectDtoApiResponse
    }
    async put__api_Projects__id_(id, data) {
        const res = await this.http.put(`/api/Projects/${id}`, data);
        return res; // expected UpdateProjectResultApiResponse
    }
    async delete__api_Projects__id_(id) {
        const res = await this.http.delete(`/api/Projects/${id}`);
        return res; // expected any
    }
}
//# sourceMappingURL=ProjectsApi.js.map