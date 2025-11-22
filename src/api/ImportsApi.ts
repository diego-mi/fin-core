import type { HttpClient } from "../http/HttpClient";

export class ImportsApi {
  constructor(private http: HttpClient) {}

  async post__api_transactions_imports_upload(data: any) {
    const res = await this.http.post(`/api/transactions/imports/upload`, data);
    return res; // expected UploadExcelResult
  }

  async post__api_transactions_imports__importAttemptId__confirm(importAttemptId: string, data: any) {
    const res = await this.http.post(`/api/transactions/imports/${importAttemptId}/confirm`, data);
    return res; // expected ConfirmImportResult
  }

  async get__api_transactions_imports_preview__importAttemptId_(importAttemptId: string) {
    const res = await this.http.get(`/api/transactions/imports/preview/${importAttemptId}`);
    return res; // expected GetImportPreviewResult
  }

  async get__api_transactions_imports_history() {
    const res = await this.http.get(`/api/transactions/imports/history`);
    return res; // expected GetImportHistoryResult
  }

}