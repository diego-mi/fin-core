import { z } from "zod";
export declare const GetProjectUsersResultSchema: z.ZodObject<{
    users: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        projectUserId: z.ZodOptional<z.ZodString>;
        projectId: z.ZodOptional<z.ZodString>;
        userId: z.ZodOptional<z.ZodString>;
        userEmail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        userFirstName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        userLastName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        role: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>;
        createdAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        createdAt?: string | undefined;
        projectId?: string | undefined;
        projectUserId?: string | undefined;
        userId?: string | undefined;
        userEmail?: string | null | undefined;
        userFirstName?: string | null | undefined;
        userLastName?: string | null | undefined;
        role?: {} | undefined;
    }, {
        createdAt?: string | undefined;
        projectId?: string | undefined;
        projectUserId?: string | undefined;
        userId?: string | undefined;
        userEmail?: string | null | undefined;
        userFirstName?: string | null | undefined;
        userLastName?: string | null | undefined;
        role?: {} | undefined;
    }>, "many">>>;
    totalCount: z.ZodOptional<z.ZodNumber>;
    page: z.ZodOptional<z.ZodNumber>;
    pageSize: z.ZodOptional<z.ZodNumber>;
    totalPages: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    totalCount?: number | undefined;
    page?: number | undefined;
    pageSize?: number | undefined;
    totalPages?: number | undefined;
    users?: {
        createdAt?: string | undefined;
        projectId?: string | undefined;
        projectUserId?: string | undefined;
        userId?: string | undefined;
        userEmail?: string | null | undefined;
        userFirstName?: string | null | undefined;
        userLastName?: string | null | undefined;
        role?: {} | undefined;
    }[] | null | undefined;
}, {
    totalCount?: number | undefined;
    page?: number | undefined;
    pageSize?: number | undefined;
    totalPages?: number | undefined;
    users?: {
        createdAt?: string | undefined;
        projectId?: string | undefined;
        projectUserId?: string | undefined;
        userId?: string | undefined;
        userEmail?: string | null | undefined;
        userFirstName?: string | null | undefined;
        userLastName?: string | null | undefined;
        role?: {} | undefined;
    }[] | null | undefined;
}>;
export type GetProjectUsersResult = z.infer<typeof GetProjectUsersResultSchema>;
//# sourceMappingURL=GetProjectUsersResult.schema.d.ts.map