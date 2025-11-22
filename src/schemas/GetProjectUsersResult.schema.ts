import { z } from "zod";
import { ProjectUserDtoSchema } from "./ProjectUserDto.schema";

export const GetProjectUsersResultSchema = z.object({
  "users": z.array(ProjectUserDtoSchema).nullable().optional(),
  "totalCount": z.number().optional(),
  "page": z.number().optional(),
  "pageSize": z.number().optional(),
  "totalPages": z.number().optional()
});

export type GetProjectUsersResult = z.infer<typeof GetProjectUsersResultSchema>;
