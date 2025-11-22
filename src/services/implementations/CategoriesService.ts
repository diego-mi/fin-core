import type { ICategoriesService } from "../interfaces/ICategoriesService";
import { CategoriesApi } from "../../api/CategoriesApi";

export class CategoriesService implements ICategoriesService {
  constructor(private api: CategoriesApi) {}

  async post__api_Categories(dto: any) {
    return await this.api.post__api_Categories(dto);
  }

  async get__api_Categories() {
    return await this.api.get__api_Categories();
  }

  async get__api_Categories__id_(id: string) {
    return await this.api.get__api_Categories__id_(id);
  }

  async put__api_Categories__id_(id: string, dto: any) {
    return await this.api.put__api_Categories__id_(id, dto);
  }

  async delete__api_Categories__id_(id: string) {
    return await this.api.delete__api_Categories__id_(id);
  }

  async post__api_Categories__categoryId__tags(categoryId: string, dto: any) {
    return await this.api.post__api_Categories__categoryId__tags(categoryId, dto);
  }

  async delete__api_Categories__categoryId__tags__tagId_(categoryId: string, tagId: string) {
    return await this.api.delete__api_Categories__categoryId__tags__tagId_(categoryId, tagId);
  }

}