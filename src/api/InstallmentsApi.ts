import type { HttpClient } from "../http/HttpClient";

export class InstallmentsApi {
  constructor(private http: HttpClient) {}

  async post__api_Installments_transactions__transactionId__simulate(transactionId: string, data: any) {
    const res = await this.http.post(`/api/Installments/transactions/${transactionId}/simulate`, data);
    return res; // expected SimulateInstallmentPlanResult
  }

  async post__api_Installments_transactions__transactionId_(transactionId: string, data: any) {
    const res = await this.http.post(`/api/Installments/transactions/${transactionId}`, data);
    return res; // expected CreateInstallmentPlanResult
  }

  async get__api_Installments_plans__id_(id: string) {
    const res = await this.http.get(`/api/Installments/plans/${id}`);
    return res; // expected InstallmentPlanDto
  }

  async delete__api_Installments_plans__id_(id: string) {
    const res = await this.http.delete(`/api/Installments/plans/${id}`);
    return res; // expected any
  }

  async post__api_Installments__id__pay(id: string, data: any) {
    const res = await this.http.post(`/api/Installments/${id}/pay`, data);
    return res; // expected PayInstallmentResult
  }

  async post__api_Installments_plans__id__anticipate(id: string, data: any) {
    const res = await this.http.post(`/api/Installments/plans/${id}/anticipate`, data);
    return res; // expected AnticipateInstallmentResult
  }

  async get__api_Installments_plans() {
    const res = await this.http.get(`/api/Installments/plans`);
    return res; // expected GetInstallmentPlansResult
  }

  async get__api_Installments_plans__id__installments(id: string) {
    const res = await this.http.get(`/api/Installments/plans/${id}/installments`);
    return res; // expected GetInstallmentsResult
  }

}