export class RecurringTransactionsService {
    api;
    constructor(api) {
        this.api = api;
    }
    async put__api_RecurringTransactions__id_(id, dto) {
        return await this.api.put__api_RecurringTransactions__id_(id, dto);
    }
    async get__api_RecurringTransactions_mandatory() {
        return await this.api.get__api_RecurringTransactions_mandatory();
    }
}
//# sourceMappingURL=RecurringTransactionsService.js.map