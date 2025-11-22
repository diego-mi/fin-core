export class InstallmentsService {
    api;
    constructor(api) {
        this.api = api;
    }
    async post__api_Installments_transactions__transactionId__simulate(transactionId, dto) {
        return await this.api.post__api_Installments_transactions__transactionId__simulate(transactionId, dto);
    }
    async post__api_Installments_transactions__transactionId_(transactionId, dto) {
        return await this.api.post__api_Installments_transactions__transactionId_(transactionId, dto);
    }
    async get__api_Installments_plans__id_(id) {
        return await this.api.get__api_Installments_plans__id_(id);
    }
    async delete__api_Installments_plans__id_(id) {
        return await this.api.delete__api_Installments_plans__id_(id);
    }
    async post__api_Installments__id__pay(id, dto) {
        return await this.api.post__api_Installments__id__pay(id, dto);
    }
    async post__api_Installments_plans__id__anticipate(id, dto) {
        return await this.api.post__api_Installments_plans__id__anticipate(id, dto);
    }
    async get__api_Installments_plans() {
        return await this.api.get__api_Installments_plans();
    }
    async get__api_Installments_plans__id__installments(id) {
        return await this.api.get__api_Installments_plans__id__installments(id);
    }
}
//# sourceMappingURL=InstallmentsService.js.map