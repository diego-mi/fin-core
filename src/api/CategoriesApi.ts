import type { HttpClient } from "../http/HttpClient";

export class CategoriesApi {
  constructor(private http: HttpClient) {}

  async post__api_Categories(data: any) {
    const res = await this.http.post(`/api/Categories`, data);
    return res; // expected CreateCategoryResultApiResponse
  }

  async get__api_Categories() {
    const res = await this.http.get(`/api/Categories`);
    return res; // expected GetCategoriesResultApiResponse
  }

  async get__api_Categories__id_(id: string) {
    const res = await this.http.get(`/api/Categories/${id}`);
    return res; // expected CategoryDtoApiResponse
  }

  async put__api_Categories__id_(id: string, data: any) {
    const res = await this.http.put(`/api/Categories/${id}`, data);
    return res; // expected UpdateCategoryResultApiResponse
  }

  async delete__api_Categories__id_(id: string) {
    const res = await this.http.delete(`/api/Categories/${id}`);
    return res; // expected any
  }

  async post__api_Categories__categoryId__tags(categoryId: string, data: any) {
    const res = await this.http.post(`/api/Categories/${categoryId}/tags`, data);
    return res; // expected AddCategoryTagResultApiResponse
  }

  async delete__api_Categories__categoryId__tags__tagId_(categoryId: string, tagId: string) {
    const res = await this.http.delete(`/api/Categories/${categoryId}/tags/${tagId}`);
    return res; // expected any
  }

}