import type { HttpClient } from "../http/HttpClient";

export class AuthApi {
  constructor(private http: HttpClient) {}

  async post__api_Auth_register(data: any) {
    const res = await this.http.post(`/api/Auth/register`, data);
    return res; // expected RegisterUserResultApiResponse
  }

  async post__api_Auth_login(data: any) {
    const res = await this.http.post(`/api/Auth/login`, data);
    return res; // expected LoginUserResultApiResponse
  }

  async get__api_Auth_me() {
    const res = await this.http.get(`/api/Auth/me`);
    return res; // expected UserDtoApiResponse
  }

}