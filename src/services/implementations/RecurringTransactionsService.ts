import type { IRecurringTransactionsService } from "../interfaces/IRecurringTransactionsService";
import { RecurringTransactionsApi } from "../../api/RecurringTransactionsApi";

export class RecurringTransactionsService implements IRecurringTransactionsService {
  constructor(private api: RecurringTransactionsApi) {}

  async put__api_RecurringTransactions__id_(id: string, dto: any) {
    return await this.api.put__api_RecurringTransactions__id_(id, dto);
  }

  async get__api_RecurringTransactions_mandatory() {
    return await this.api.get__api_RecurringTransactions_mandatory();
  }

}