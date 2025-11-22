import type { CategoryDto } from "./CategoryDto.dto";

export type CategoryDtoApiResponse = {
  success?: boolean;
  data?: CategoryDto;
  notifications?: any;
};
