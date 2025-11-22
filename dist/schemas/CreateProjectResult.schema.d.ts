import { z } from "zod";
export declare const CreateProjectResultSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currency: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
    createdAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    createdAt?: string | undefined;
    description?: string | null | undefined;
    currency?: {} | undefined;
    projectId?: string | undefined;
}, {
    name?: string | null | undefined;
    createdAt?: string | undefined;
    description?: string | null | undefined;
    currency?: {} | undefined;
    projectId?: string | undefined;
}>;
export type CreateProjectResult = z.infer<typeof CreateProjectResultSchema>;
//# sourceMappingURL=CreateProjectResult.schema.d.ts.map