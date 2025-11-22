export class BudgetsApi {
    http;
    constructor(http) {
        this.http = http;
    }
    async post__api_budgets(data) {
        const res = await this.http.post(`/api/budgets`, data);
        return res; // expected CreateBudgetResultApiResponse
    }
    async get__api_budgets() {
        const res = await this.http.get(`/api/budgets`);
        return res; // expected GetBudgetsResultApiResponse
    }
    async put__api_budgets__id_(id, data) {
        const res = await this.http.put(`/api/budgets/${id}`, data);
        return res; // expected UpdateBudgetResultApiResponse
    }
    async put__api_budgets__id__apply_method(id, data) {
        const res = await this.http.put(`/api/budgets/${id}/apply-method`, data);
        return res; // expected ApplyBudgetMethodResultApiResponse
    }
    async put__api_budgets__id__adjust(id, data) {
        const res = await this.http.put(`/api/budgets/${id}/adjust`, data);
        return res; // expected AdjustBudgetResultApiResponse
    }
    async put__api_budgets_batch(data) {
        const res = await this.http.put(`/api/budgets/batch`, data);
        return res; // expected UpdateBudgetsBatchResultApiResponse
    }
    async post__api_budgets_batch(data) {
        const res = await this.http.post(`/api/budgets/batch`, data);
        return res; // expected CreateBudgetsBatchResultApiResponse
    }
}
//# sourceMappingURL=BudgetsApi.js.map