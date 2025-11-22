import { z } from "zod";
export declare const GetTransactionTypesResultSchema: z.ZodObject<{
    transactionTypes: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        icon: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        isActive: z.ZodOptional<z.ZodBoolean>;
        createdAt: z.ZodOptional<z.ZodString>;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        name?: string | null | undefined;
        createdAt?: string | undefined;
        description?: string | null | undefined;
        id?: string | undefined;
        isActive?: boolean | undefined;
        updatedAt?: string | null | undefined;
        color?: string | null | undefined;
        icon?: string | null | undefined;
    }, {
        name?: string | null | undefined;
        createdAt?: string | undefined;
        description?: string | null | undefined;
        id?: string | undefined;
        isActive?: boolean | undefined;
        updatedAt?: string | null | undefined;
        color?: string | null | undefined;
        icon?: string | null | undefined;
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
    transactionTypes?: {
        name?: string | null | undefined;
        createdAt?: string | undefined;
        description?: string | null | undefined;
        id?: string | undefined;
        isActive?: boolean | undefined;
        updatedAt?: string | null | undefined;
        color?: string | null | undefined;
        icon?: string | null | undefined;
    }[] | null | undefined;
}, {
    totalCount?: number | undefined;
    page?: number | undefined;
    pageSize?: number | undefined;
    totalPages?: number | undefined;
    transactionTypes?: {
        name?: string | null | undefined;
        createdAt?: string | undefined;
        description?: string | null | undefined;
        id?: string | undefined;
        isActive?: boolean | undefined;
        updatedAt?: string | null | undefined;
        color?: string | null | undefined;
        icon?: string | null | undefined;
    }[] | null | undefined;
}>;
export type GetTransactionTypesResult = z.infer<typeof GetTransactionTypesResultSchema>;
//# sourceMappingURL=GetTransactionTypesResult.schema.d.ts.map