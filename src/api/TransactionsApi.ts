import type { HttpClient } from "../http/HttpClient";

export class TransactionsApi {
  constructor(private http: HttpClient) {}

  async post__api_Transactions(data: any) {
    const res = await this.http.post(`/api/Transactions`, data);
    return res; // expected TransactionDto
  }

  async get__api_Transactions() {
    const res = await this.http.get(`/api/Transactions`);
    return res; // expected GetTransactionsResult
  }

  async get__api_Transactions__id_(id: string) {
    const res = await this.http.get(`/api/Transactions/${id}`);
    return res; // expected TransactionDto
  }

  async put__api_Transactions__id_(id: string, data: any) {
    const res = await this.http.put(`/api/Transactions/${id}`, data);
    return res; // expected UpdateTransactionResult
  }

  async delete__api_Transactions__id_(id: string) {
    const res = await this.http.delete(`/api/Transactions/${id}`);
    return res; // expected any
  }

  async post__api_Transactions_split(data: any) {
    const res = await this.http.post(`/api/Transactions/split`, data);
    return res; // expected CreateTransactionSplitResult
  }

  async get__api_Transactions__id__splits(id: string) {
    const res = await this.http.get(`/api/Transactions/${id}/splits`);
    return res; // expected GetTransactionSplitsResult
  }

  async post__api_Transactions__id__splits(id: string, data: any) {
    const res = await this.http.post(`/api/Transactions/${id}/splits`, data);
    return res; // expected AddSplitToTransactionResult
  }

  async put__api_Transactions__id__splits__splitId_(id: string, splitId: string, data: any) {
    const res = await this.http.put(`/api/Transactions/${id}/splits/${splitId}`, data);
    return res; // expected UpdateTransactionSplitResult
  }

  async delete__api_Transactions__id__splits__splitId_(id: string, splitId: string) {
    const res = await this.http.delete(`/api/Transactions/${id}/splits/${splitId}`);
    return res; // expected any
  }

}