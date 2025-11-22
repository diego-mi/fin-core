import type { HttpClient } from "../http/HttpClient";
export declare class CategoriesApi {
    private http;
    constructor(http: HttpClient);
    post__api_Categories(data: any): Promise<import("..").HttpResponse<unknown>>;
    get__api_Categories(): Promise<import("..").HttpResponse<unknown>>;
    get__api_Categories__id_(id: string): Promise<import("..").HttpResponse<unknown>>;
    put__api_Categories__id_(id: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    delete__api_Categories__id_(id: string): Promise<import("..").HttpResponse<unknown>>;
    post__api_Categories__categoryId__tags(categoryId: string, data: any): Promise<import("..").HttpResponse<unknown>>;
    delete__api_Categories__categoryId__tags__tagId_(categoryId: string, tagId: string): Promise<import("..").HttpResponse<unknown>>;
}
//# sourceMappingURL=CategoriesApi.d.ts.map