import { z } from "zod";
export declare const RegisterUserDtoSchema: z.ZodObject<{
    email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    password: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    firstName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    lastName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    email?: string | null | undefined;
    password?: string | null | undefined;
    firstName?: string | null | undefined;
    lastName?: string | null | undefined;
}, {
    email?: string | null | undefined;
    password?: string | null | undefined;
    firstName?: string | null | undefined;
    lastName?: string | null | undefined;
}>;
export type RegisterUserDto = z.infer<typeof RegisterUserDtoSchema>;
//# sourceMappingURL=RegisterUserDto.schema.d.ts.map