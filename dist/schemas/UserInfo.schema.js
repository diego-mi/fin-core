import { z } from "zod";
export const UserInfoSchema = z.object({
    "id": z.string().optional(),
    "email": z.string().nullable().optional(),
    "firstName": z.string().nullable().optional(),
    "lastName": z.string().nullable().optional()
});
//# sourceMappingURL=UserInfo.schema.js.map