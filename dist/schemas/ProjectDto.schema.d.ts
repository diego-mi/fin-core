import { z } from "zod";
export declare const ProjectDtoSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    createdAt: z.ZodOptional<z.ZodString>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    createdAt?: string | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    id?: string | undefined;
    isActive?: boolean | undefined;
    updatedAt?: string | null | undefined;
}, {
    name?: string | null | undefined;
    createdAt?: string | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
    id?: string | undefined;
    isActive?: boolean | undefined;
    updatedAt?: string | null | undefined;
}>;
export type ProjectDto = z.infer<typeof ProjectDtoSchema>;
//# sourceMappingURL=ProjectDto.schema.d.ts.map