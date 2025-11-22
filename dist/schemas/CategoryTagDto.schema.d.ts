import { z } from "zod";
export declare const CategoryTagDtoSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    createdAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | null | undefined;
    createdAt?: string | undefined;
    id?: string | undefined;
}, {
    name?: string | null | undefined;
    createdAt?: string | undefined;
    id?: string | undefined;
}>;
export type CategoryTagDto = z.infer<typeof CategoryTagDtoSchema>;
//# sourceMappingURL=CategoryTagDto.schema.d.ts.map