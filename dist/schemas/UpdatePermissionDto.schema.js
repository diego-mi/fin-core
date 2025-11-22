import { z } from "zod";
import { ProjectRoleSchema } from "./ProjectRole.schema";
export const UpdatePermissionDtoSchema = z.object({
    "role": ProjectRoleSchema.optional()
});
//# sourceMappingURL=UpdatePermissionDto.schema.js.map