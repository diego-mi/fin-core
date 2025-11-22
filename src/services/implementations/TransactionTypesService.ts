import type { ITransactionTypesService } from "../interfaces/ITransactionTypesService";
import { TransactionTypesApi } from "../../api/TransactionTypesApi";

export class TransactionTypesService implements ITransactionTypesService {
  constructor(private api: TransactionTypesApi) {}

  async post__api_transaction_types(dto: any) {
    return await this.api.post__api_transaction_types(dto);
  }

  async get__api_transaction_types() {
    return await this.api.get__api_transaction_types();
  }

  async get__api_transaction_types__id_(id: string) {
    return await this.api.get__api_transaction_types__id_(id);
  }

  async put__api_transaction_types__id_(id: string, dto: any) {
    return await this.api.put__api_transaction_types__id_(id, dto);
  }

  async delete__api_transaction_types__id_(id: string) {
    return await this.api.delete__api_transaction_types__id_(id);
  }

}