import { z } from "zod";

export const RegisterUserDtoSchema = z.object({
  "email": z.string().nullable().optional(),
  "password": z.string().nullable().optional(),
  "firstName": z.string().nullable().optional(),
  "lastName": z.string().nullable().optional()
});

export type RegisterUserDto = z.infer<typeof RegisterUserDtoSchema>;
