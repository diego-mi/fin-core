export class RecurringTransactionsApi {
    http;
    constructor(http) {
        this.http = http;
    }
    async put__api_RecurringTransactions__id_(id, data) {
        const res = await this.http.put(`/api/RecurringTransactions/${id}`, data);
        return res; // expected UpdateRecurringTransactionResult
    }
    async get__api_RecurringTransactions_mandatory() {
        const res = await this.http.get(`/api/RecurringTransactions/mandatory`);
        return res; // expected GetMandatoryRecurringTransactionsResult
    }
}
//# sourceMappingURL=RecurringTransactionsApi.js.map