import { z } from "zod";
import { UserDtoSchema } from "./UserDto.schema";

export const UserDtoApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": UserDtoSchema.optional(),
  "notifications": z.any().nullable().optional()
});

export type UserDtoApiResponse = z.infer<typeof UserDtoApiResponseSchema>;
