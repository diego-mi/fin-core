export class BudgetsService {
    api;
    constructor(api) {
        this.api = api;
    }
    async post__api_budgets(dto) {
        return await this.api.post__api_budgets(dto);
    }
    async get__api_budgets() {
        return await this.api.get__api_budgets();
    }
    async put__api_budgets__id_(id, dto) {
        return await this.api.put__api_budgets__id_(id, dto);
    }
    async put__api_budgets__id__apply_method(id, dto) {
        return await this.api.put__api_budgets__id__apply_method(id, dto);
    }
    async put__api_budgets__id__adjust(id, dto) {
        return await this.api.put__api_budgets__id__adjust(id, dto);
    }
    async put__api_budgets_batch(dto) {
        return await this.api.put__api_budgets_batch(dto);
    }
    async post__api_budgets_batch(dto) {
        return await this.api.post__api_budgets_batch(dto);
    }
}
//# sourceMappingURL=BudgetsService.js.map