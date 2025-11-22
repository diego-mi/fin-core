import type { ITransactionsService } from "../interfaces/ITransactionsService";
import { TransactionsApi } from "../../api/TransactionsApi";

export class TransactionsService implements ITransactionsService {
  constructor(private api: TransactionsApi) {}

  async post__api_Transactions(dto: any) {
    return await this.api.post__api_Transactions(dto);
  }

  async get__api_Transactions() {
    return await this.api.get__api_Transactions();
  }

  async get__api_Transactions__id_(id: string) {
    return await this.api.get__api_Transactions__id_(id);
  }

  async put__api_Transactions__id_(id: string, dto: any) {
    return await this.api.put__api_Transactions__id_(id, dto);
  }

  async delete__api_Transactions__id_(id: string) {
    return await this.api.delete__api_Transactions__id_(id);
  }

  async post__api_Transactions_split(dto: any) {
    return await this.api.post__api_Transactions_split(dto);
  }

  async get__api_Transactions__id__splits(id: string) {
    return await this.api.get__api_Transactions__id__splits(id);
  }

  async post__api_Transactions__id__splits(id: string, dto: any) {
    return await this.api.post__api_Transactions__id__splits(id, dto);
  }

  async put__api_Transactions__id__splits__splitId_(id: string, splitId: string, dto: any) {
    return await this.api.put__api_Transactions__id__splits__splitId_(id, splitId, dto);
  }

  async delete__api_Transactions__id__splits__splitId_(id: string, splitId: string) {
    return await this.api.delete__api_Transactions__id__splits__splitId_(id, splitId);
  }

}