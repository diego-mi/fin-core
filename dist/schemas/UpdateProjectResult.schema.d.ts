import { z } from "zod";
export declare const UpdateProjectResultSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    updatedAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    description?: string | null | undefined;
    currency?: {} | undefined;
    projectId?: string | undefined;
    updatedAt?: string | undefined;
}, {
    name?: string | null | undefined;
    description?: string | null | undefined;
    currency?: {} | undefined;
    projectId?: string | undefined;
    updatedAt?: string | undefined;
}>;
export type UpdateProjectResult = z.infer<typeof UpdateProjectResultSchema>;
//# sourceMappingURL=UpdateProjectResult.schema.d.ts.map