import { z } from "zod";
export declare const UpdateProjectDtoSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
}, {
    name?: string | null | undefined;
    description?: string | null | undefined;
    currency?: string | null | undefined;
}>;
export type UpdateProjectDto = z.infer<typeof UpdateProjectDtoSchema>;
//# sourceMappingURL=UpdateProjectDto.schema.d.ts.map