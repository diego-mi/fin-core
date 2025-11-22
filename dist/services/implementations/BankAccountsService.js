export class BankAccountsService {
    api;
    constructor(api) {
        this.api = api;
    }
    async post__api_bank_accounts(dto) {
        return await this.api.post__api_bank_accounts(dto);
    }
    async get__api_bank_accounts() {
        return await this.api.get__api_bank_accounts();
    }
    async get__api_bank_accounts__id_(id) {
        return await this.api.get__api_bank_accounts__id_(id);
    }
    async put__api_bank_accounts__id_(id, dto) {
        return await this.api.put__api_bank_accounts__id_(id, dto);
    }
    async delete__api_bank_accounts__id_(id) {
        return await this.api.delete__api_bank_accounts__id_(id);
    }
}
//# sourceMappingURL=BankAccountsService.js.map