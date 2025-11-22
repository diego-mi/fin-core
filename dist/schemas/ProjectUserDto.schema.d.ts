import { z } from "zod";
export declare const ProjectUserDtoSchema: z.ZodObject<{
    projectUserId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
    userId: z.ZodOptional<z.ZodString>;
    userEmail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    userFirstName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    userLastName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    role: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    createdAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    createdAt?: string | undefined;
    projectId?: string | undefined;
    projectUserId?: string | undefined;
    userId?: string | undefined;
    userEmail?: string | null | undefined;
    userFirstName?: string | null | undefined;
    userLastName?: string | null | undefined;
    role?: {} | undefined;
}, {
    createdAt?: string | undefined;
    projectId?: string | undefined;
    projectUserId?: string | undefined;
    userId?: string | undefined;
    userEmail?: string | null | undefined;
    userFirstName?: string | null | undefined;
    userLastName?: string | null | undefined;
    role?: {} | undefined;
}>;
export type ProjectUserDto = z.infer<typeof ProjectUserDtoSchema>;
//# sourceMappingURL=ProjectUserDto.schema.d.ts.map