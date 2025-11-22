import { z } from "zod";

export const RegisterUserResultSchema = z.object({
  "userId": z.string().optional(),
  "email": z.string().nullable().optional(),
  "firstName": z.string().nullable().optional(),
  "lastName": z.string().nullable().optional()
});

export type RegisterUserResult = z.infer<typeof RegisterUserResultSchema>;
