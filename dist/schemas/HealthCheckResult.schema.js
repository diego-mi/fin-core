import { z } from "zod";
export const HealthCheckResultSchema = z.object({
    "status": z.string().nullable().optional(),
    "timestamp": z.string().optional(),
    "dependencies": z.object({}).nullable().optional()
});
//# sourceMappingURL=HealthCheckResult.schema.js.map