export interface IInstallmentsService {
    post__api_Installments_transactions__transactionId__simulate(transactionId: string, dto: any): Promise<any>;
    post__api_Installments_transactions__transactionId_(transactionId: string, dto: any): Promise<any>;
    get__api_Installments_plans__id_(id: string): Promise<any>;
    delete__api_Installments_plans__id_(id: string): Promise<any>;
    post__api_Installments__id__pay(id: string, dto: any): Promise<any>;
    post__api_Installments_plans__id__anticipate(id: string, dto: any): Promise<any>;
    get__api_Installments_plans(): Promise<any>;
    get__api_Installments_plans__id__installments(id: string): Promise<any>;
}
//# sourceMappingURL=IInstallmentsService.d.ts.map