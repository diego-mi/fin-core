import { z } from "zod";
import { ProjectDtoSchema } from "./ProjectDto.schema";
export const GetProjectsResultSchema = z.object({
    "projects": z.array(ProjectDtoSchema).nullable().optional(),
    "totalCount": z.number().optional(),
    "page": z.number().optional(),
    "pageSize": z.number().optional(),
    "totalPages": z.number().optional()
});
//# sourceMappingURL=GetProjectsResult.schema.js.map