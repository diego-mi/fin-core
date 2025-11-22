import type { HttpClient } from "../http/HttpClient";

export class TransactionTypesApi {
  constructor(private http: HttpClient) {}

  async post__api_transaction_types(data: any) {
    const res = await this.http.post(`/api/transaction-types`, data);
    return res; // expected CreateTransactionTypeResult
  }

  async get__api_transaction_types() {
    const res = await this.http.get(`/api/transaction-types`);
    return res; // expected GetTransactionTypesResult
  }

  async get__api_transaction_types__id_(id: string) {
    const res = await this.http.get(`/api/transaction-types/${id}`);
    return res; // expected TransactionTypeDto
  }

  async put__api_transaction_types__id_(id: string, data: any) {
    const res = await this.http.put(`/api/transaction-types/${id}`, data);
    return res; // expected UpdateTransactionTypeResult
  }

  async delete__api_transaction_types__id_(id: string) {
    const res = await this.http.delete(`/api/transaction-types/${id}`);
    return res; // expected any
  }

}