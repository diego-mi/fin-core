import type { IHealthService } from "../interfaces/IHealthService";
import { HealthApi } from "../../api/HealthApi";

export class HealthService implements IHealthService {
  constructor(private api: HealthApi) {}

  async get__api_Health() {
    return await this.api.get__api_Health();
  }

}