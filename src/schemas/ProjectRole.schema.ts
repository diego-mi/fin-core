import { z } from "zod";

export const ProjectRoleSchema = z.object({

});

export type ProjectRole = z.infer<typeof ProjectRoleSchema>;
