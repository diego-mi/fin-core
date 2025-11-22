export class TransactionsService {
    api;
    constructor(api) {
        this.api = api;
    }
    async post__api_Transactions(dto) {
        return await this.api.post__api_Transactions(dto);
    }
    async get__api_Transactions() {
        return await this.api.get__api_Transactions();
    }
    async get__api_Transactions__id_(id) {
        return await this.api.get__api_Transactions__id_(id);
    }
    async put__api_Transactions__id_(id, dto) {
        return await this.api.put__api_Transactions__id_(id, dto);
    }
    async delete__api_Transactions__id_(id) {
        return await this.api.delete__api_Transactions__id_(id);
    }
    async post__api_Transactions_split(dto) {
        return await this.api.post__api_Transactions_split(dto);
    }
    async get__api_Transactions__id__splits(id) {
        return await this.api.get__api_Transactions__id__splits(id);
    }
    async post__api_Transactions__id__splits(id, dto) {
        return await this.api.post__api_Transactions__id__splits(id, dto);
    }
    async put__api_Transactions__id__splits__splitId_(id, splitId, dto) {
        return await this.api.put__api_Transactions__id__splits__splitId_(id, splitId, dto);
    }
    async delete__api_Transactions__id__splits__splitId_(id, splitId) {
        return await this.api.delete__api_Transactions__id__splits__splitId_(id, splitId);
    }
}
//# sourceMappingURL=TransactionsService.js.map