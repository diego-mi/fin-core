import { z } from "zod";

export const UserDtoSchema = z.object({
  "id": z.string().optional(),
  "email": z.string().nullable().optional(),
  "firstName": z.string().nullable().optional(),
  "lastName": z.string().nullable().optional(),
  "isActive": z.boolean().optional(),
  "createdAt": z.string().optional()
});

export type UserDto = z.infer<typeof UserDtoSchema>;
