import type { IAuthService } from "../interfaces/IAuthService";
import { AuthApi } from "../../api/AuthApi";

export class AuthService implements IAuthService {
  constructor(private api: AuthApi) {}

  async post__api_Auth_register(dto: any) {
    return await this.api.post__api_Auth_register(dto);
  }

  async post__api_Auth_login(dto: any) {
    return await this.api.post__api_Auth_login(dto);
  }

  async get__api_Auth_me() {
    return await this.api.get__api_Auth_me();
  }

}