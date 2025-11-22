import { z } from "zod";
import { CurrencySchema } from "./Currency.schema";

export const CreateProjectResultSchema = z.object({
  "projectId": z.string().optional(),
  "name": z.string().nullable().optional(),
  "description": z.string().nullable().optional(),
  "currency": CurrencySchema.optional(),
  "createdAt": z.string().optional()
});

export type CreateProjectResult = z.infer<typeof CreateProjectResultSchema>;
