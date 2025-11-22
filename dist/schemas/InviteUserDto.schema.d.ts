import { z } from "zod";
export declare const InviteUserDtoSchema: z.ZodObject<{
    userEmail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    role: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
}, "strip", z.ZodTypeAny, {
    userEmail?: string | null | undefined;
    role?: {} | undefined;
}, {
    userEmail?: string | null | undefined;
    role?: {} | undefined;
}>;
export type InviteUserDto = z.infer<typeof InviteUserDtoSchema>;
//# sourceMappingURL=InviteUserDto.schema.d.ts.map