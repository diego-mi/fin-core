import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";

export const UpdateProjectResultSchema = z.object({
  "projectId": z.string().optional(),
  "name": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "currency": CurrencySchema.optional(),
  "updatedAt": z.string().optional()
});

export type UpdateProjectResult = z.infer<typeof UpdateProjectResultSchema>;
