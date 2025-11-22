import type { HttpClient } from "../http/HttpClient";

export class RecurringTransactionsApi {
  constructor(private http: HttpClient) {}

  async put__api_RecurringTransactions__id_(id: string, data: any) {
    const res = await this.http.put(`/api/RecurringTransactions/${id}`, data);
    return res; // expected UpdateRecurringTransactionResult
  }

  async get__api_RecurringTransactions_mandatory() {
    const res = await this.http.get(`/api/RecurringTransactions/mandatory`);
    return res; // expected GetMandatoryRecurringTransactionsResult
  }

}