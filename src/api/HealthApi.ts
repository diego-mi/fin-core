import type { HttpClient } from "../http/HttpClient";

export class HealthApi {
  constructor(private http: HttpClient) {}

  async get__api_Health() {
    const res = await this.http.get(`/api/Health`);
    return res; // expected HealthCheckResult
  }

}