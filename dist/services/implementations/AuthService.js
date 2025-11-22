export class AuthService {
    api;
    constructor(api) {
        this.api = api;
    }
    async post__api_Auth_register(dto) {
        return await this.api.post__api_Auth_register(dto);
    }
    async post__api_Auth_login(dto) {
        return await this.api.post__api_Auth_login(dto);
    }
    async get__api_Auth_me() {
        return await this.api.get__api_Auth_me();
    }
}
//# sourceMappingURL=AuthService.js.map