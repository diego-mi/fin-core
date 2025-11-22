export class HealthApi {
    http;
    constructor(http) {
        this.http = http;
    }
    async get__api_Health() {
        const res = await this.http.get(`/api/Health`);
        return res; // expected HealthCheckResult
    }
}
//# sourceMappingURL=HealthApi.js.map