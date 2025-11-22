import { z } from "zod";

export const ObjectApiResponseSchema = z.object({
  "success": z.boolean().optional(),
  "data": z.any().nullable().optional(),
  "notifications": z.any().nullable().optional()
});

export type ObjectApiResponse = z.infer<typeof ObjectApiResponseSchema>;
