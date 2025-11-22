import { z } from "zod";

export const LoginUserDtoSchema = z.object({
  "email": z.string().nullable().optional(),
  "password": z.string().nullable().optional()
});

export type LoginUserDto = z.infer<typeof LoginUserDtoSchema>;
