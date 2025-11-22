import { z } from "zod";
export declare const UpdateUserPermissionResultSchema: z.ZodObject<{
    projectUserId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    userId: z.ZodOptional<z.ZodString>;
    role: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
}, "strip", z.ZodTypeAny, {
    projectId?: string | undefined;
    projectUserId?: string | undefined;
    userId?: string | undefined;
    role?: {} | undefined;
}, {
    projectId?: string | undefined;
    projectUserId?: string | undefined;
    userId?: string | undefined;
    role?: {} | undefined;
}>;
export type UpdateUserPermissionResult = z.infer<typeof UpdateUserPermissionResultSchema>;
//# sourceMappingURL=UpdateUserPermissionResult.schema.d.ts.map