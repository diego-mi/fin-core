import { z } from "zod";
import { ProjectRoleSchema } from "./ProjectRole.schema";

export const ProjectUserDtoSchema = z.object({
  "projectUserId": z.string().optional(),
  "projectId": z.string().optional(),
  "userId": z.string().optional(),
  "userEmail": z.string().nullable().optional(),
  "userFirstName": z.string().nullable().optional(),
  "userLastName": z.string().nullable().optional(),
  "role": ProjectRoleSchema.optional(),
  "createdAt": z.string().optional()
});

export type ProjectUserDto = z.infer<typeof ProjectUserDtoSchema>;
