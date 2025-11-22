import type { HttpClient } from "../http/HttpClient";

export class BankAccountsApi {
  constructor(private http: HttpClient) {}

  async post__api_bank_accounts(data: any) {
    const res = await this.http.post(`/api/bank-accounts`, data);
    return res; // expected BankAccountDtoApiResponse
  }

  async get__api_bank_accounts() {
    const res = await this.http.get(`/api/bank-accounts`);
    return res; // expected GetBankAccountsResultApiResponse
  }

  async get__api_bank_accounts__id_(id: string) {
    const res = await this.http.get(`/api/bank-accounts/${id}`);
    return res; // expected BankAccountDtoApiResponse
  }

  async put__api_bank_accounts__id_(id: string, data: any) {
    const res = await this.http.put(`/api/bank-accounts/${id}`, data);
    return res; // expected UpdateBankAccountResultApiResponse
  }

  async delete__api_bank_accounts__id_(id: string) {
    const res = await this.http.delete(`/api/bank-accounts/${id}`);
    return res; // expected any
  }

}