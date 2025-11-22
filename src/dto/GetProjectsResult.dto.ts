import type { ProjectDto } from "./ProjectDto.dto";

export type GetProjectsResult = {
  projects?: ProjectDto[];
  totalCount?: number;
  page?: number;
  pageSize?: number;
  totalPages?: number;
};
