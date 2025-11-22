import { z } from "zod";

export const ProblemDetailsSchema = z.object({
  "type": z.string().nullable().optional(),
  "title": z.string().nullable().optional(),
  "status": z.number().nullable().optional(),
  "detail": z.string().nullable().optional(),
  "instance": z.string().nullable().optional()
});

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>;
