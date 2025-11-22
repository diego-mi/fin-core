export class TransactionTypesService {
    api;
    constructor(api) {
        this.api = api;
    }
    async post__api_transaction_types(dto) {
        return await this.api.post__api_transaction_types(dto);
    }
    async get__api_transaction_types() {
        return await this.api.get__api_transaction_types();
    }
    async get__api_transaction_types__id_(id) {
        return await this.api.get__api_transaction_types__id_(id);
    }
    async put__api_transaction_types__id_(id, dto) {
        return await this.api.put__api_transaction_types__id_(id, dto);
    }
    async delete__api_transaction_types__id_(id) {
        return await this.api.delete__api_transaction_types__id_(id);
    }
}
//# sourceMappingURL=TransactionTypesService.js.map