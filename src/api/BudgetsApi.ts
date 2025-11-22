import type { HttpClient } from "../http/HttpClient";

export class BudgetsApi {
  constructor(private http: HttpClient) {}

  async post__api_budgets(data: any) {
    const res = await this.http.post(`/api/budgets`, data);
    return res; // expected CreateBudgetResultApiResponse
  }

  async get__api_budgets() {
    const res = await this.http.get(`/api/budgets`);
    return res; // expected GetBudgetsResultApiResponse
  }

  async put__api_budgets__id_(id: string, data: any) {
    const res = await this.http.put(`/api/budgets/${id}`, data);
    return res; // expected UpdateBudgetResultApiResponse
  }

  async put__api_budgets__id__apply_method(id: string, data: any) {
    const res = await this.http.put(`/api/budgets/${id}/apply-method`, data);
    return res; // expected ApplyBudgetMethodResultApiResponse
  }

  async put__api_budgets__id__adjust(id: string, data: any) {
    const res = await this.http.put(`/api/budgets/${id}/adjust`, data);
    return res; // expected AdjustBudgetResultApiResponse
  }

  async put__api_budgets_batch(data: any) {
    const res = await this.http.put(`/api/budgets/batch`, data);
    return res; // expected UpdateBudgetsBatchResultApiResponse
  }

  async post__api_budgets_batch(data: any) {
    const res = await this.http.post(`/api/budgets/batch`, data);
    return res; // expected CreateBudgetsBatchResultApiResponse
  }

}