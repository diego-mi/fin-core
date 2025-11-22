export class ApiApi {
    http;
    constructor(http) {
        this.http = http;
    }
    async get__() {
        const res = await this.http.get(`/`);
        return res; // expected any
    }
}
//# sourceMappingURL=ApiApi.js.map