export interface ICategoriesService {
    post__api_Categories(dto: any): Promise<any>;
    get__api_Categories(): Promise<any>;
    get__api_Categories__id_(id: string): Promise<any>;
    put__api_Categories__id_(id: string, dto: any): Promise<any>;
    delete__api_Categories__id_(id: string): Promise<any>;
    post__api_Categories__categoryId__tags(categoryId: string, dto: any): Promise<any>;
    delete__api_Categories__categoryId__tags__tagId_(categoryId: string, tagId: string): Promise<any>;
}
//# sourceMappingURL=ICategoriesService.d.ts.map