import { z } from "zod";
export declare const CreateCategoryDtoSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    icon: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    description?: string | null | undefined;
    projectId?: string | undefined;
    color?: string | null | undefined;
    icon?: string | null | undefined;
}, {
    name?: string | null | undefined;
    description?: string | null | undefined;
    projectId?: string | undefined;
    color?: string | null | undefined;
    icon?: string | null | undefined;
}>;
export type CreateCategoryDto = z.infer<typeof CreateCategoryDtoSchema>;
//# sourceMappingURL=CreateCategoryDto.schema.d.ts.map