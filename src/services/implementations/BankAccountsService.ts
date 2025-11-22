import type { IBankAccountsService } from "../interfaces/IBankAccountsService";
import { BankAccountsApi } from "../../api/BankAccountsApi";

export class BankAccountsService implements IBankAccountsService {
  constructor(private api: BankAccountsApi) {}

  async post__api_bank_accounts(dto: any) {
    return await this.api.post__api_bank_accounts(dto);
  }

  async get__api_bank_accounts() {
    return await this.api.get__api_bank_accounts();
  }

  async get__api_bank_accounts__id_(id: string) {
    return await this.api.get__api_bank_accounts__id_(id);
  }

  async put__api_bank_accounts__id_(id: string, dto: any) {
    return await this.api.put__api_bank_accounts__id_(id, dto);
  }

  async delete__api_bank_accounts__id_(id: string) {
    return await this.api.delete__api_bank_accounts__id_(id);
  }

}