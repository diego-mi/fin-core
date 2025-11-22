import type { IBudgetsService } from "../interfaces/IBudgetsService";
import { BudgetsApi } from "../../api/BudgetsApi";

export class BudgetsService implements IBudgetsService {
  constructor(private api: BudgetsApi) {}

  async post__api_budgets(dto: any) {
    return await this.api.post__api_budgets(dto);
  }

  async get__api_budgets() {
    return await this.api.get__api_budgets();
  }

  async put__api_budgets__id_(id: string, dto: any) {
    return await this.api.put__api_budgets__id_(id, dto);
  }

  async put__api_budgets__id__apply_method(id: string, dto: any) {
    return await this.api.put__api_budgets__id__apply_method(id, dto);
  }

  async put__api_budgets__id__adjust(id: string, dto: any) {
    return await this.api.put__api_budgets__id__adjust(id, dto);
  }

  async put__api_budgets_batch(dto: any) {
    return await this.api.put__api_budgets_batch(dto);
  }

  async post__api_budgets_batch(dto: any) {
    return await this.api.post__api_budgets_batch(dto);
  }

}