import { z } from "zod";
export declare const UpdatePermissionDtoSchema: z.ZodObject<{
    role: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
}, "strip", z.ZodTypeAny, {
    role?: {} | undefined;
}, {
    role?: {} | undefined;
}>;
export type UpdatePermissionDto = z.infer<typeof UpdatePermissionDtoSchema>;
//# sourceMappingURL=UpdatePermissionDto.schema.d.ts.map