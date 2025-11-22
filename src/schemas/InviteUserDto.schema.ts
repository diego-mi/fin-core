import { z } from "zod";
import { ProjectRoleSchema } from "./ProjectRole.schema";

export const InviteUserDtoSchema = z.object({
  "userEmail": z.string().nullable().optional(),
  "role": ProjectRoleSchema.optional()
});

export type InviteUserDto = z.infer<typeof InviteUserDtoSchema>;
