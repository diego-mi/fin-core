export class AuthApi {
    http;
    constructor(http) {
        this.http = http;
    }
    async post__api_Auth_register(data) {
        const res = await this.http.post(`/api/Auth/register`, data);
        return res; // expected RegisterUserResultApiResponse
    }
    async post__api_Auth_login(data) {
        const res = await this.http.post(`/api/Auth/login`, data);
        return res; // expected LoginUserResultApiResponse
    }
    async get__api_Auth_me() {
        const res = await this.http.get(`/api/Auth/me`);
        return res; // expected UserDtoApiResponse
    }
}
//# sourceMappingURL=AuthApi.js.map