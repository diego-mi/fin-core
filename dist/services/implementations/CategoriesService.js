export class CategoriesService {
    api;
    constructor(api) {
        this.api = api;
    }
    async post__api_Categories(dto) {
        return await this.api.post__api_Categories(dto);
    }
    async get__api_Categories() {
        return await this.api.get__api_Categories();
    }
    async get__api_Categories__id_(id) {
        return await this.api.get__api_Categories__id_(id);
    }
    async put__api_Categories__id_(id, dto) {
        return await this.api.put__api_Categories__id_(id, dto);
    }
    async delete__api_Categories__id_(id) {
        return await this.api.delete__api_Categories__id_(id);
    }
    async post__api_Categories__categoryId__tags(categoryId, dto) {
        return await this.api.post__api_Categories__categoryId__tags(categoryId, dto);
    }
    async delete__api_Categories__categoryId__tags__tagId_(categoryId, tagId) {
        return await this.api.delete__api_Categories__categoryId__tags__tagId_(categoryId, tagId);
    }
}
//# sourceMappingURL=CategoriesService.js.map