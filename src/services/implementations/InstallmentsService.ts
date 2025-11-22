import type { IInstallmentsService } from "../interfaces/IInstallmentsService";
import { InstallmentsApi } from "../../api/InstallmentsApi";

export class InstallmentsService implements IInstallmentsService {
  constructor(private api: InstallmentsApi) {}

  async post__api_Installments_transactions__transactionId__simulate(transactionId: string, dto: any) {
    return await this.api.post__api_Installments_transactions__transactionId__simulate(transactionId, dto);
  }

  async post__api_Installments_transactions__transactionId_(transactionId: string, dto: any) {
    return await this.api.post__api_Installments_transactions__transactionId_(transactionId, dto);
  }

  async get__api_Installments_plans__id_(id: string) {
    return await this.api.get__api_Installments_plans__id_(id);
  }

  async delete__api_Installments_plans__id_(id: string) {
    return await this.api.delete__api_Installments_plans__id_(id);
  }

  async post__api_Installments__id__pay(id: string, dto: any) {
    return await this.api.post__api_Installments__id__pay(id, dto);
  }

  async post__api_Installments_plans__id__anticipate(id: string, dto: any) {
    return await this.api.post__api_Installments_plans__id__anticipate(id, dto);
  }

  async get__api_Installments_plans() {
    return await this.api.get__api_Installments_plans();
  }

  async get__api_Installments_plans__id__installments(id: string) {
    return await this.api.get__api_Installments_plans__id__installments(id);
  }

}