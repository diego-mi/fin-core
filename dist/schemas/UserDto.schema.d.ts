import { z } from "zod";
export declare const UserDtoSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    firstName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    lastName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    createdAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    createdAt?: string | undefined;
    id?: string | undefined;
    isActive?: boolean | undefined;
    email?: string | null | undefined;
    firstName?: string | null | undefined;
    lastName?: string | null | undefined;
}, {
    createdAt?: string | undefined;
    id?: string | undefined;
    isActive?: boolean | undefined;
    email?: string | null | undefined;
    firstName?: string | null | undefined;
    lastName?: string | null | undefined;
}>;
export type UserDto = z.infer<typeof UserDtoSchema>;
//# sourceMappingURL=UserDto.schema.d.ts.map