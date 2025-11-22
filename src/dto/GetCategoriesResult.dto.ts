import type { CategoryDto } from "./CategoryDto.dto";

export type GetCategoriesResult = {
  categories?: CategoryDto[];
  totalCount?: number;
  page?: number;
  pageSize?: number;
  totalPages?: number;
};
