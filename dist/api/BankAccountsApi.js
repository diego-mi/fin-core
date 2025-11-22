export class BankAccountsApi {
    http;
    constructor(http) {
        this.http = http;
    }
    async post__api_bank_accounts(data) {
        const res = await this.http.post(`/api/bank-accounts`, data);
        return res; // expected BankAccountDtoApiResponse
    }
    async get__api_bank_accounts() {
        const res = await this.http.get(`/api/bank-accounts`);
        return res; // expected GetBankAccountsResultApiResponse
    }
    async get__api_bank_accounts__id_(id) {
        const res = await this.http.get(`/api/bank-accounts/${id}`);
        return res; // expected BankAccountDtoApiResponse
    }
    async put__api_bank_accounts__id_(id, data) {
        const res = await this.http.put(`/api/bank-accounts/${id}`, data);
        return res; // expected UpdateBankAccountResultApiResponse
    }
    async delete__api_bank_accounts__id_(id) {
        const res = await this.http.delete(`/api/bank-accounts/${id}`);
        return res; // expected any
    }
}
//# sourceMappingURL=BankAccountsApi.js.map