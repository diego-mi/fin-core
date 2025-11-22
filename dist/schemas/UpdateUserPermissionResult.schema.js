import { z } from "zod";
import { ProjectRoleSchema } from "./ProjectRole.schema";
export const UpdateUserPermissionResultSchema = z.object({
    "projectUserId": z.string().optional(),
    "projectId": z.string().optional(),
    "userId": z.string().optional(),
    "role": ProjectRoleSchema.optional()
});
//# sourceMappingURL=UpdateUserPermissionResult.schema.js.map