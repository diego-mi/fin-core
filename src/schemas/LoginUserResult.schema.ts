import { z } from "zod";
import { UserInfoSchema } from "./UserInfo.schema";

export const LoginUserResultSchema = z.object({
  "token": z.string().nullable().optional(),
  "user": UserInfoSchema.optional()
});

export type LoginUserResult = z.infer<typeof LoginUserResultSchema>;
