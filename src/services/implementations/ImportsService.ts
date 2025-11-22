import type { IImportsService } from "../interfaces/IImportsService";
import { ImportsApi } from "../../api/ImportsApi";

export class ImportsService implements IImportsService {
  constructor(private api: ImportsApi) {}

  async post__api_transactions_imports_upload(dto: any) {
    return await this.api.post__api_transactions_imports_upload(dto);
  }

  async post__api_transactions_imports__importAttemptId__confirm(importAttemptId: string, dto: any) {
    return await this.api.post__api_transactions_imports__importAttemptId__confirm(importAttemptId, dto);
  }

  async get__api_transactions_imports_preview__importAttemptId_(importAttemptId: string) {
    return await this.api.get__api_transactions_imports_preview__importAttemptId_(importAttemptId);
  }

  async get__api_transactions_imports_history() {
    return await this.api.get__api_transactions_imports_history();
  }

}