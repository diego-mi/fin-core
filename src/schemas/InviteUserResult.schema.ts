import { z } from "zod";
import { ProjectRoleSchema } from "./ProjectRole.schema";

export const InviteUserResultSchema = z.object({
  "projectUserId": z.string().optional(),
  "projectId": z.string().optional(),
  "userId": z.string().optional(),
  "userEmail": z.string().nullable().optional(),
  "role": ProjectRoleSchema.optional()
});

export type InviteUserResult = z.infer<typeof InviteUserResultSchema>;
