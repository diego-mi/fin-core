export interface IBudgetsService {
    post__api_budgets(dto: any): Promise<any>;
    get__api_budgets(): Promise<any>;
    put__api_budgets__id_(id: string, dto: any): Promise<any>;
    put__api_budgets__id__apply_method(id: string, dto: any): Promise<any>;
    put__api_budgets__id__adjust(id: string, dto: any): Promise<any>;
    put__api_budgets_batch(dto: any): Promise<any>;
    post__api_budgets_batch(dto: any): Promise<any>;
}
//# sourceMappingURL=IBudgetsService.d.ts.map