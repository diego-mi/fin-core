import { z } from "zod";
import { AnticipatedInstallmentItemSchema } from "./AnticipatedInstallmentItem.schema";
export const AnticipateInstallmentResultSchema = z.object({
    "installmentPlanId": z.string().optional(),
    "anticipatedCount": z.number().optional(),
    "totalInterestSaved": z.number().optional(),
    "anticipatedInstallments": z.array(AnticipatedInstallmentItemSchema).nullable().optional()
});
//# sourceMappingURL=AnticipateInstallmentResult.schema.js.map