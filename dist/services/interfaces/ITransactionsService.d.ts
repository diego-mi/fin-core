export interface ITransactionsService {
    post__api_Transactions(dto: any): Promise<any>;
    get__api_Transactions(): Promise<any>;
    get__api_Transactions__id_(id: string): Promise<any>;
    put__api_Transactions__id_(id: string, dto: any): Promise<any>;
    delete__api_Transactions__id_(id: string): Promise<any>;
    post__api_Transactions_split(dto: any): Promise<any>;
    get__api_Transactions__id__splits(id: string): Promise<any>;
    post__api_Transactions__id__splits(id: string, dto: any): Promise<any>;
    put__api_Transactions__id__splits__splitId_(id: string, splitId: string, dto: any): Promise<any>;
    delete__api_Transactions__id__splits__splitId_(id: string, splitId: string): Promise<any>;
}
//# sourceMappingURL=ITransactionsService.d.ts.map