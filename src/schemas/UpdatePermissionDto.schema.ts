import { z } from "zod";
import { ProjectRoleSchema } from "./ProjectRole.schema";

export const UpdatePermissionDtoSchema = z.object({
  "role": ProjectRoleSchema.optional()
});

export type UpdatePermissionDto = z.infer<typeof UpdatePermissionDtoSchema>;
