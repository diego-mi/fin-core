export class TransactionTypesApi {
    http;
    constructor(http) {
        this.http = http;
    }
    async post__api_transaction_types(data) {
        const res = await this.http.post(`/api/transaction-types`, data);
        return res; // expected CreateTransactionTypeResult
    }
    async get__api_transaction_types() {
        const res = await this.http.get(`/api/transaction-types`);
        return res; // expected GetTransactionTypesResult
    }
    async get__api_transaction_types__id_(id) {
        const res = await this.http.get(`/api/transaction-types/${id}`);
        return res; // expected TransactionTypeDto
    }
    async put__api_transaction_types__id_(id, data) {
        const res = await this.http.put(`/api/transaction-types/${id}`, data);
        return res; // expected UpdateTransactionTypeResult
    }
    async delete__api_transaction_types__id_(id) {
        const res = await this.http.delete(`/api/transaction-types/${id}`);
        return res; // expected any
    }
}
//# sourceMappingURL=TransactionTypesApi.js.map