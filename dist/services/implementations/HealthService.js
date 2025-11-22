export class HealthService {
    api;
    constructor(api) {
        this.api = api;
    }
    async get__api_Health() {
        return await this.api.get__api_Health();
    }
}
//# sourceMappingURL=HealthService.js.map