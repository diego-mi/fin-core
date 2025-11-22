import type { ICategoriesService } from "../interfaces/ICategoriesService";
import { CategoriesApi } from "../../api/CategoriesApi";
export declare class CategoriesService implements ICategoriesService {
    private api;
    constructor(api: CategoriesApi);
    post__api_Categories(dto: any): Promise<import("../..").HttpResponse<unknown>>;
    get__api_Categories(): Promise<import("../..").HttpResponse<unknown>>;
    get__api_Categories__id_(id: string): Promise<import("../..").HttpResponse<unknown>>;
    put__api_Categories__id_(id: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    delete__api_Categories__id_(id: string): Promise<import("../..").HttpResponse<unknown>>;
    post__api_Categories__categoryId__tags(categoryId: string, dto: any): Promise<import("../..").HttpResponse<unknown>>;
    delete__api_Categories__categoryId__tags__tagId_(categoryId: string, tagId: string): Promise<import("../..").HttpResponse<unknown>>;
}
//# sourceMappingURL=CategoriesService.d.ts.map