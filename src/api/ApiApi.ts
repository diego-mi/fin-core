import type { HttpClient } from "../http/HttpClient";

export class ApiApi {
  constructor(private http: HttpClient) {}

  async get__() {
    const res = await this.http.get(`/`);
    return res; // expected any
  }

}