import { z } from "zod";
export declare const HealthCheckResultSchema: z.ZodObject<{
    status: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    timestamp: z.ZodOptional<z.ZodString>;
    dependencies: z.ZodOptional<z.ZodNullable<z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>>>;
}, "strip", z.ZodTypeAny, {
    status?: string | null | undefined;
    timestamp?: string | undefined;
    dependencies?: {} | null | undefined;
}, {
    status?: string | null | undefined;
    timestamp?: string | undefined;
    dependencies?: {} | null | undefined;
}>;
export type HealthCheckResult = z.infer<typeof HealthCheckResultSchema>;
//# sourceMappingURL=HealthCheckResult.schema.d.ts.map