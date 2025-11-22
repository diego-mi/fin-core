import { z } from "zod";
export declare const InviteUserResultSchema: z.ZodObject<{
    projectUserId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    userId: z.ZodOptional<z.ZodString>;
    userEmail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    role: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
}, "strip", z.ZodTypeAny, {
    projectId?: string | undefined;
    projectUserId?: string | undefined;
    userId?: string | undefined;
    userEmail?: string | null | undefined;
    role?: {} | undefined;
}, {
    projectId?: string | undefined;
    projectUserId?: string | undefined;
    userId?: string | undefined;
    userEmail?: string | null | undefined;
    role?: {} | undefined;
}>;
export type InviteUserResult = z.infer<typeof InviteUserResultSchema>;
//# sourceMappingURL=InviteUserResult.schema.d.ts.map