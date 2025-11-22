import { z } from "zod";
import { InstallmentPlanListItemDtoSchema } from "./InstallmentPlanListItemDto.schema";

export const GetInstallmentPlansResultSchema = z.object({
  "plans": z.array(InstallmentPlanListItemDtoSchema).nullable().optional(),
  "totalCount": z.number().optional(),
  "page": z.number().optional(),
  "pageSize": z.number().optional(),
  "totalPages": z.number().optional()
});

export type GetInstallmentPlansResult = z.infer<typeof GetInstallmentPlansResultSchema>;
