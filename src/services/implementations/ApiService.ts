import type { IApiService } from "../interfaces/IApiService";
import { ApiApi } from "../../api/ApiApi";

export class ApiService implements IApiService {
  constructor(private api: ApiApi) {}

  async get__() {
    return await this.api.get__();
  }

}