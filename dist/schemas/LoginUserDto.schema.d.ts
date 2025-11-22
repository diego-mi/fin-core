import { z } from "zod";
export declare const LoginUserDtoSchema: z.ZodObject<{
    email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    password: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    email?: string | null | undefined;
    password?: string | null | undefined;
}, {
    email?: string | null | undefined;
    password?: string | null | undefined;
}>;
export type LoginUserDto = z.infer<typeof LoginUserDtoSchema>;
//# sourceMappingURL=LoginUserDto.schema.d.ts.map