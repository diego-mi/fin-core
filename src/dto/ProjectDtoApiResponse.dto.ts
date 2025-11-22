import type { ProjectDto } from "./ProjectDto.dto";

export type ProjectDtoApiResponse = {
  success?: boolean;
  data?: ProjectDto;
  notifications?: any;
};
