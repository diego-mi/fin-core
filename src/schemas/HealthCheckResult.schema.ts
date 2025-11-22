import { z } from "zod";

export const HealthCheckResultSchema = z.object({
  "status": z.string().nullable().optional(),
  "timestamp": z.string().optional(),
  "dependencies": z.object({  }).nullable().optional()
});

export type HealthCheckResult = z.infer<typeof HealthCheckResultSchema>;
