export class CategoriesApi {
    http;
    constructor(http) {
        this.http = http;
    }
    async post__api_Categories(data) {
        const res = await this.http.post(`/api/Categories`, data);
        return res; // expected CreateCategoryResultApiResponse
    }
    async get__api_Categories() {
        const res = await this.http.get(`/api/Categories`);
        return res; // expected GetCategoriesResultApiResponse
    }
    async get__api_Categories__id_(id) {
        const res = await this.http.get(`/api/Categories/${id}`);
        return res; // expected CategoryDtoApiResponse
    }
    async put__api_Categories__id_(id, data) {
        const res = await this.http.put(`/api/Categories/${id}`, data);
        return res; // expected UpdateCategoryResultApiResponse
    }
    async delete__api_Categories__id_(id) {
        const res = await this.http.delete(`/api/Categories/${id}`);
        return res; // expected any
    }
    async post__api_Categories__categoryId__tags(categoryId, data) {
        const res = await this.http.post(`/api/Categories/${categoryId}/tags`, data);
        return res; // expected AddCategoryTagResultApiResponse
    }
    async delete__api_Categories__categoryId__tags__tagId_(categoryId, tagId) {
        const res = await this.http.delete(`/api/Categories/${categoryId}/tags/${tagId}`);
        return res; // expected any
    }
}
//# sourceMappingURL=CategoriesApi.js.map